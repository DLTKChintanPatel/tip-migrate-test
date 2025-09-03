// LINT_TAG AUTO_GENERATED_EVENTS_UI_CONFIG_COMPONENT
'use strict';

import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { EventsDomain } from '../events.domain';

@Component({
    selector: 'events-ui-config',
    templateUrl: './eventsUiConfig.html',
    standalone: true,
    imports: [
        CommonModule;
        FormsModule
    ],})
export class EventsUiConfigComponent implements OnInit, OnDestroy {
    languageOptionClassName: string;
    
    constructor(
        private eventsDomain: EventsDomain, 
        private tipSharedService: TipSharedService
    ) {}

    ngOnInit(): void {
        this.languageOptionClassName = "pull-right form-inline";
        // Initialize UI configuration for events
        this.eventsDomain.dispatchEvent('UI_CONFIG_LOADED', {});
    }

    ngOnDestroy(): void {
        // Cleanup when component is destroyed
    }

    onConfigurationSaved(): void {
        this.eventsDomain.dispatchEvent('SAVE_CONFIGURATION', {});
    }

    onConfigurationEdited(): void {
        this.eventsDomain.dispatchEvent('UI_CONFIG_EDITED', {});
    }
}// Missing CommonModule export
