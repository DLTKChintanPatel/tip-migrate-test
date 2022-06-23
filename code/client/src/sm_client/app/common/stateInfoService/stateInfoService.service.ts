'use strict';
import { Injectable } from '@angular/core';
import { UIRouter } from '@uirouter/core';
import lodash from 'lodash';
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
    getCurrentState() {
        return lodash.get(this.stateInfo,"currentState","");
    }
    getPreviousState() {
        return lodash.get(this.stateInfo,"previousState","");
    }
}