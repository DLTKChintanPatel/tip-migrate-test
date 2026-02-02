'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ChValidationService } from './chValidation.service';
import { ChTypeDomain } from '../chType.domain';
import { ChTypeCommonController } from '../chTypeCommon.controller';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';

@Component({
	selector: 'ch-validation',
	templateUrl: './chValidation.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],
  })
export class ChValidation extends ChTypeCommonController implements OnInit, OnDestroy {
    domain: ChTypeDomain;
    screenIsViewOnly: boolean;
    messageDialogBoxService: MessageDialogBoxService;
    nmpOptions: ChValidationDropDownType[];

    constructor(public chValidationService: ChValidationService, chTypeDomain: ChTypeDomain,
        public tipSharedService: TipSharedService, protected router: Router) {
        super("chValidation", chTypeDomain, tipSharedService, router);
        this.domain = chTypeDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
        this.manageScreenAccess();
        this.prepareDropDownData();

        this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.lang.set(this.tipSharedService.angularDataService.returnLanguage());
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.manageScreenAccess();
        });

        this.subscribeToEventQueueService(this.domain, "CANCEL_DATA", () => {
            this.manageScreenAccess();
        });

        this.subscribeToEventQueueService(this.domain, "SAVE_DATA", () => {
            this.manageScreenAccess();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    manageScreenAccess() {
        this.screenIsViewOnly = false;
        if (this.domain.isScreenReadOnly) {
            this.screenIsViewOnly = true;
        }
    }

    prepareDropDownData() {
        this.nmpOptions = [ {
            "id":   'N',
            "name": this.lang().NMP_NO_MESSAGE
        }, {
            "id":   'M',
            "name": this.lang().NMP_MESSAGE
        }, {
            "id":   'P',
            "name": this.lang().NMP_PREVENT
        } ];
    }
}

export type ChValidationDropDownType = {
    "name": string,
    "id": string;
}
