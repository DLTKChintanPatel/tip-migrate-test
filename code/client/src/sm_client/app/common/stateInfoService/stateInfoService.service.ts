'use strict';
import { Injectable } from '@angular/core';
// MIGRATION: UI-Router removed, using Angular Router
// import { UIRouter } from '@uirouter/core';
import { Router, NavigationEnd } from '@angular/router';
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
    constructor(private router: Router, private angularDataService: AngularDataService) {
        this.registerDefaultTransitionSuccess();
    }

    setTransitionInfo(stateInfo: StateInfo) {
        this.stateInfo = stateInfo;
    }

    getTransitionInfo() {
        return this.stateInfo;
    }

    registerDefaultTransitionSuccess() {
        this.deregisterTransitionOnSuccess = this.navigationService.transitionService.onSuccess({to: "**"}, (transition) => {
            let stateTransitionInfoOnSuccess: StateInfo;
            stateTransitionInfoOnSuccess = {
                currentState: transition.to().name,
                previousState: transition.from().name,
                currentStateParams: transition.to().params
            }
            this.setTransitionInfo(stateTransitionInfoOnSuccess);
            this.angularDataService.updateLoggedInUsers();
        });
    }

    getCurrentState() {
        return lodash.get(this.stateInfo,"currentState", null);
    }

    getPreviousState() {
        return lodash.get(this.stateInfo,"previousState", null);
    }
}