'use strict';
import { Injectable } from '@angular/core';
import { UIRouter } from '@uirouter/core';
export type StateInfo = {
    previousState: string,
    currentState: string,
    currentStateParams: any
}

@Injectable({
    providedIn: 'root',
})

export class StateInfoService {
    stateInfo : StateInfo;
    uiRouter: UIRouter;
    deregisterTransitionOnSuccess: Function;
    constructor(uiRouter: UIRouter) {
        this.uiRouter = uiRouter;
        this.registerDefaultTransitionSuccess();
    }

    setTransitionInfo(stateInfo: StateInfo) {
        this.stateInfo = stateInfo;
    }
    getTransitionInfo() {
        return this.stateInfo;
    }
    registerDefaultTransitionSuccess() {
        this.deregisterTransitionOnSuccess = this.uiRouter.transitionService.onSuccess({to: "**"}, (transition) => {
            let stateTransitionInfoOnSuccess: StateInfo;
            stateTransitionInfoOnSuccess = {
                currentState: transition.to().name,
                previousState: transition.from().name,
                currentStateParams: transition.to().params
            }
            this.setTransitionInfo(stateTransitionInfoOnSuccess);
        });
    }
    // deregisterAllEvents() {
    //     const deregisterFunctions = [this.deregisterTransitionOnSuccess]
    //     deregisterFunctions
    //         .filter(func => Boolean(func))
    //         .forEach(func => func());
    //     this.eventQueueServiceSubscriptions
    //         .filter(subscription => !subscription.closed)
    //         .forEach(subscription => subscription.unsubscribe())
    // }
}