'use strict';
import { Injectable } from '@angular/core';
import { UIRouter } from '@uirouter/core';
import lodash from 'lodash';
import DataService from '../dataservice/dataService';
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
    constructor(private uiRouter: UIRouter,private dataService: DataService) {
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
            this.dataService.updateLoggedInUsers();
        });
    }
    getCurrentState() {
        return lodash.get(this.stateInfo,"currentState","");
    }
    getPreviousState() {
        return lodash.get(this.stateInfo,"previousState","");
    }
}