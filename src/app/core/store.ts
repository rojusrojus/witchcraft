// src/app/core/store.ts
import { BehaviorSubject, Observable } from 'rxjs';
import { distinctUntilChanged, map } from 'rxjs/operators';

export class Store<T extends object> {
  private state$: BehaviorSubject<T>;

  constructor(initialState: T) {
    this.state$ = new BehaviorSubject<T>(initialState);
  }

  // Get the whole state
  get value(): T {
    return this.state$.getValue();
  }

  // Observable for the whole state
  select$(): Observable<T> {
    return this.state$.asObservable().pipe(distinctUntilChanged());
  }

  // Select a slice of state by key
  select<K extends keyof T>(key: K): Observable<T[K]> {
    return this.state$.pipe(
      map((state) => state[key]),
      distinctUntilChanged()
    );
  }

  // Update state
  setState(nextState: Partial<T>): void {
    this.state$.next({
      ...this.value,
      ...nextState,
    });
  }
}
