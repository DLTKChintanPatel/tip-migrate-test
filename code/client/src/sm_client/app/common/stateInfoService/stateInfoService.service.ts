'use strict';
import { Injectable, OnDestroy } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { Location } from '@angular/common';
import * as lodash from 'lodash';
import { AngularDataService } from '../dataservice/angularDataService.service';

export type StateInfo = {
    previousState: string,
    currentState: string,
    currentStateParams: any
}

@Injectable({
    providedIn: 'root',
})
export class StateInfoService implements OnDestroy {
    stateInfo : StateInfo;
    private navigationSubscription: any;
    constructor(readonly router: Router, readonly location: Location, readonly angularDataService: AngularDataService) {
        this.registerDefaultTransitionSuccess();
    }

    setTransitionInfo(stateInfo: StateInfo): void {
        this.stateInfo = stateInfo;
    }

    getTransitionInfo(): StateInfo {
        return this.stateInfo;
    }

    /**
     * Register navigation event listener to track state transitions
     * Updates state info only after successful navigation completes
     */
    registerDefaultTransitionSuccess(): void {
        this.navigationSubscription = this.router.events.subscribe((event) => {
            if (event instanceof NavigationEnd) {
                const params = this.location.getState() || {};

                const stateTransitionInfoOnSuccess: StateInfo = {
                    currentState: event.url,
                    previousState: this.stateInfo ? this.stateInfo.currentState : '',
                    currentStateParams: params
                };
                this.setTransitionInfo(stateTransitionInfoOnSuccess);

                this.angularDataService.updateLoggedInUsers();
            }
        });
    }

    getCurrentStateParams(): any {
        return lodash.get(this.stateInfo,"currentStateParams", {});
    }

    getCurrentState(): string | null {
        return lodash.get(this.stateInfo,"currentState", null);
    }

    getPreviousState(): string | null {
        return lodash.get(this.stateInfo,"previousState", null);
    }

    ngOnDestroy(): void {
        if (this.navigationSubscription) {
            this.navigationSubscription.unsubscribe();
        }
    }
}