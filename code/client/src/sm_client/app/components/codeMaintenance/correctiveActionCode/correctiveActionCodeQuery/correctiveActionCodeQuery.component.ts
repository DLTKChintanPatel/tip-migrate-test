'use strict';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { CorrectiveActionCodeDomain } from '../correctiveActionCode.domain';
import { CorrectiveActionCodeCommonController } from '../correctiveActionCodeCommon.controller';
import { CorrectiveActionCodeQueryService } from './correctiveActionCodeQuery.service';
import { triStateCheckBoxToggled, prepareCheckboxParams } from '../../../../../../sm_client/app/utils/dxUtils/dxCheckboxUtils'; 
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';

@Component({
    selector: 'corrective-action-code-query',
    templateUrl: './correctiveActionCodeQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule
    ]
})
export class CorrectiveActionCodeQuery extends CorrectiveActionCodeCommonController implements OnInit, OnDestroy {
    correctiveActionCodeQueryService: CorrectiveActionCodeQueryService;
    dataSerice: AngularDataService;
    domain: CorrectiveActionCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    correctiveActionCodeMRUValues: any;

    constructor(correctiveActionCodeQueryService: CorrectiveActionCodeQueryService, angularDataService: AngularDataService, correctiveActionCodeDomain: CorrectiveActionCodeDomain,
        messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super('correctiveActionCodeQuery', angularDataService, navigationService, correctiveActionCodeDomain, tipSharedService, router);
        this.correctiveActionCodeQueryService = correctiveActionCodeQueryService;
        this.angularDataService = angularDataService;
        this.domain = correctiveActionCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", (event) => {
            // TODO: Fix hlog usage - $log.info( 'recordChanged' );
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    clearQuery() {
        // TODO: Fix hlog usage - $log.info( 'clearQuery' );
        this.domain.userData = {
            usingChildren: false,
            correctCode: null,
            correctLongDesc: null,
            appliesToFracas: null,
            caTrace: null,
            chTrace: null,
            ncTrace: null,
        };
        this.domain.active = true;
    }

    queryData() {
        // TODO: Fix hlog usage - $log.info( 'queryData' );
        let params = {
            "correctCode":     this.domain.userData.correctCode,
            "correctLongDesc": this.domain.userData.correctLongDesc,
            "ncTrace":         prepareCheckboxParams(this.domain.userData, "ncTrace"),
            "caTrace":         prepareCheckboxParams(this.domain.userData, "caTrace"),
            "chTrace":         prepareCheckboxParams(this.domain.userData, "chTrace"),
            "appliesToFracas": prepareCheckboxParams(this.domain.userData, "appliesToFracas"),
            "appliesToSpr":    null,
            "rStatus":         this.domain.active == true ? "A" : "I",
            "businessUnit":    this.userData.businessUnit,
            "queryLbu":        this.domain.userData.usingChildren
        };
        this.correctiveActionCodeQueryService.getCorrectiveActionCodeList( params ).toPromise()
            .then( data => {
                // TODO: Fix hlog usage - $log.info( 'getCorrectiveActionCodeList: ', data );
                if ( data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.correctiveRecordList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.domain.gridSettings = {};
                    this.navToListTab();
                }
            } );
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }
}// Missing CommonModule export
