// LINT_TAG 506CDD127BD4BF0E4A97BA82EBC0B025210DDCE37D0F39933AEEB28306A17058
'use strict';

import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { UIRouter } from '@uirouter/core';
import lodash from 'lodash';
import DataService from '../../../common/dataservice/dataService';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { ApqVoidDomain } from './apqVoid.domain';
import {ApqVoidService} from './apqVoid.service';
import { ApqVoidCommonController } from './apqVoidCommon.controller';
import $log from 'hlog';
import { dateToFrmtDateDetailed } from '../../../utils/dateUtils';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';


@Component({
	selector: 'apq-void',
    templateUrl: './apqVoid.html'
  })

  export class ApqVoid extends ApqVoidCommonController implements OnInit, OnDestroy {
    apqVoidService: ApqVoidService;
    dataService: DataService;
    vari: any[];
    domain: ApqVoidDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    readOnly: boolean;
    constructor(apqVoidService: ApqVoidService, dataService: DataService,
        apqVoidDomain: ApqVoidDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("apqVoid", apqVoidService,dataService,messageDialogBoxService, uiRouter, apqVoidDomain, tipSharedService);
        this.domain = apqVoidDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.apqVoidService = apqVoidService;
        this.vari = this.dataService.returnLanguage();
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
            this.vari = this.dataService.returnLanguage();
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
