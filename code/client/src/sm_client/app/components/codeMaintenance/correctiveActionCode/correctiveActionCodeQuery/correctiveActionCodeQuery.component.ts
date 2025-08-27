'use strict';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// TODO: Fix hlog import - import $log from "hlog";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { CorrectiveActionCodeDomain } from '../correctiveActionCode.domain';
import { CorrectiveActionCodeCommonController } from '../correctiveActionCodeCommon.controller';
import { CorrectiveActionCodeQueryService } from './correctiveActionCodeQuery.service';
import { triStateCheckBoxToggled, prepareCheckboxParams } from '../../../../../../sm_client/app/utils/dxUtils/dxCheckboxUtils'; 
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'corrective-action-code-query',
    templateUrl: './correctiveActionCodeQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,        FormsModule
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
        messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService) {
        super('correctiveActionCodeQuery', angularDataService, navigationService, correctiveActionCodeDomain, tipSharedService);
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
        this.domain.queryData = {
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
            "correctCode":     this.domain.queryData.correctCode,
            "correctLongDesc": this.domain.queryData.correctLongDesc,
            "ncTrace":         prepareCheckboxParams(this.domain.queryData, "ncTrace"),
            "caTrace":         prepareCheckboxParams(this.domain.queryData, "caTrace"),
            "chTrace":         prepareCheckboxParams(this.domain.queryData, "chTrace"),
            "appliesToFracas": prepareCheckboxParams(this.domain.queryData, "appliesToFracas"),
            "appliesToSpr":    null,
            "rStatus":         this.domain.active == true ? "A" : "I",
            "businessUnit":    this.userData.businessUnit,
            "queryLbu":        this.domain.queryData.usingChildren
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
