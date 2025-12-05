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
            // Get params from navigation extras (if explicitly provided)
            let params = this.router.currentNavigation()?.extras.state || {};

            // If no params provided AND navigating between siblings, inherit params (like UI-Router)
            if (Object.keys(params).length === 0 && this.hasSameParent(this.stateInfo?.currentState, event.url)) {
                params = { ...this.stateInfo?.currentStateParams };
            }

            const stateTransitionInfoOnSuccess: StateInfo = {
                currentState: event.url,
                previousState: this.stateInfo ? this.stateInfo.currentState : '',
                currentStateParams: params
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

    /**
     * Check if two URLs share the same parent (sibling routes)
     * Used to auto-preserve params like UI-Router does
     *
     * Example: /app/charmanagement/query and /app/charmanagement/list → true (siblings)
     * Example: /app/charmanagement/query and /app/dashboard → false (different parents)
     */
    private hasSameParent(currentUrl: string | undefined, targetUrl: string): boolean {
        if (!currentUrl) {
            return false;
        }

        // Clean URLs (remove query params and fragments)
        const cleanCurrent = currentUrl.split('?')[0].split('#')[0];
        const cleanTarget = targetUrl.split('?')[0].split('#')[0];

        // Get parent paths by removing last segment
        const currentParent = cleanCurrent.substring(0, cleanCurrent.lastIndexOf('/'));
        const targetParent = cleanTarget.substring(0, cleanTarget.lastIndexOf('/'));

        // Return true if parents match and are not empty
        return currentParent === targetParent && currentParent.length > 0;
    }

    ngOnDestroy(): void {
        // MIGRATION: Clean up subscription
        if (this.navigationSubscription) {
            this.navigationSubscription.unsubscribe();
        }
    }
}