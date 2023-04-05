'use strict';
import { Inject, Injectable } from '@angular/core';
import { UIRouter } from '@uirouter/core';
import lodash from 'lodash';
import { AngularDataService } from '../dataservice/angularDataService.service';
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
    deregisterTransitionOnSuccess: Function;
    constructor(private uiRouter: UIRouter, private angularDataService: AngularDataService, @Inject('$rootScope') private rootScope: any) {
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
            this.updateRootScope(stateTransitionInfoOnSuccess);
            this.angularDataService.updateLoggedInUsers();
        });
    }

    getCurrentState() {
        return lodash.get(this.stateInfo,"currentState", this.rootScope.currentState);
    }

    getPreviousState() {
        return lodash.get(this.stateInfo,"previousState", this.rootScope.previousState);
    }

    // TODO Migration: Will be removed after fully migrated
    updateRootScope(stateInfo: StateInfo) {
        this.rootScope.currentState = stateInfo.currentState;
        this.rootScope.previousState = stateInfo.previousState;
    }
}