// LINT_TAG 506CDD127BD4BF0E4A97BA82EBC0B025210DDCE37D0F39933AEEB28306A17058
'use strict';

import { RouterModule } from '@angular/router';

import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
// MIGRATION: UI-Router removed, using NavigationService
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import * as lodash from 'lodash';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { ApqVoidDomain } from './apqVoid.domain';
import {ApqVoidService} from './apqVoid.service';
import { ApqVoidCommonController } from './apqVoidCommon.controller';
// TODO: Fix hlog import - import $log from "hlog";
import { dateToFrmtDateDetailed } from '../../../utils/dateUtils';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';

@Component({
	selector: 'apq-void',
    templateUrl: './apqVoid.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ]
})

  export class ApqVoid extends ApqVoidCommonController implements OnInit, OnDestroy {
    apqVoidService: ApqVoidService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: ApqVoidDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    readOnly: boolean;
    constructor(apqVoidService: ApqVoidService, angularDataService: AngularDataService,
        apqVoidDomain: ApqVoidDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("apqVoid", apqVoidService,angularDataService,messageDialogBoxService, navigationService, apqVoidDomain, tipSharedService);
        this.domain = apqVoidDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.apqVoidService = apqVoidService;
        this.vari = this.angularDataService.returnLanguage();
        this.tipSharedService = tipSharedService;
        super.activate();

    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'UPDATE_LANG', () => {
            this.vari = this.angularDataService.returnLanguage();
        });
    }

    allowPrev() {
        return (this.domain.originalGridData && this.domain.originalGridData.length > 0
            && this.domain.currentRecordIndex > 0) ? true : false;
    }

    allowNext() {
        return (this.domain.originalGridData  && this.domain.originalGridData.length > 0
             && this.domain.currentRecordIndex < (this.domain.currentGridResults.length - 1)) ? true : false;
    }

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
        this.domain.dispatchEvent('APQ_VOID_CHANGED');
    }

    prevRecord() {
        this.domain.currentRecordIndex--;
        this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
        this.domain.dispatchEvent('APQ_VOID_CHANGED');
    }

    nextRecord() {
        this.domain.currentRecordIndex++;
        this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
        this.domain.dispatchEvent('APQ_VOID_CHANGED');
    }

    lastRecord() {
        this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
        this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
        this.domain.dispatchEvent('APQ_VOID_CHANGED');
    }
}
