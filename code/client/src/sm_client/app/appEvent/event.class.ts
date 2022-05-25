export class AppEvent<T, P> {
    constructor(
      public type: T,
      public payload?: P,
    ) {}
  }
