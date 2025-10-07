'use strict';
import { Injectable } from '@angular/core';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../services/navigation.service';

// MIGRATION: UI-Router removed, using Angular Router
import { Router, NavigationEnd, NavigationStart } from '@angular/router';
import { filter } from 'rxjs/operators';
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

export class StateInfoService {
    stateInfo : StateInfo;
    private navigationSubscription: any;
    constructor(private router: Router, private angularDataService: AngularDataService) {
        this.registerDefaultTransitionSuccess();
    }

    setTransitionInfo(stateInfo: StateInfo): void {
        this.stateInfo = stateInfo;
    }

    getTransitionInfo(): StateInfo {
        return this.stateInfo;
    }

    registerDefaultTransitionSuccess(): void {
        this.navigationSubscription = this.router.events
        .pipe(filter(event => event instanceof NavigationStart))
        .subscribe((event: NavigationStart) => {
            const stateTransitionInfoOnSuccess: StateInfo = {
                currentState: event.url,
                previousState: this.stateInfo ? this.stateInfo.currentState : '',
                currentStateParams: this.router.currentNavigation()?.extras.state || {}
            };
            this.setTransitionInfo(stateTransitionInfoOnSuccess);
        });
        // MIGRATION: Using Angular Router NavigationEnd events instead of UI-Router transitions
        this.navigationSubscription = this.router.events.pipe(
            filter(event => event instanceof NavigationEnd)
        ).subscribe((event: NavigationEnd) => {
            // let stateTransitionInfoOnSuccess: StateInfo;
            // stateTransitionInfoOnSuccess = {
            //     currentState: event.url,
            //     previousState: this.stateInfo ? this.stateInfo.currentState : '',
            //     currentStateParams: this.router.currentNavigation()?.extras.state
            // }
            // this.setTransitionInfo(stateTransitionInfoOnSuccess);
            this.angularDataService.updateLoggedInUsers();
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
        // MIGRATION: Clean up subscription
        if (this.navigationSubscription) {
            this.navigationSubscription.unsubscribe();
        }
    }
}