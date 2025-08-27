// LINT_TAG 1BADAA88F27711F3C759BAB524418E4E4BF90C06ACDFE243BEC98BC13D0D09A1
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { ApprRejectCommonController } from '../apprRejectCommon.controller';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {  ApprRejectQueryService } from './apprRejectQuery.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ApprRejectDomain } from '../apprReject.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { triStateCheckBoxToggled } from '../../../../utils/dxUtils/dxCheckboxUtils'; 

@Component({
	selector: 'appr-reject-query',
	templateUrl: './apprRejectQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,        FormsModule
    ],})

export class ApprRejectQuery extends ApprRejectCommonController implements OnInit, OnDestroy {

    apprRejectQueryService:  ApprRejectQueryService;
    domain: ApprRejectDomain;
    messageDialogBoxService: MessageDialogBoxService;

    constructor(apprRejectQueryService:  ApprRejectQueryService, angularDataService: AngularDataService, apprRejectDomain: ApprRejectDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService) {
        super('apprRejectQuery', angularDataService, navigationService, apprRejectDomain, tipSharedService);

        this.apprRejectQueryService = apprRejectQueryService;
        this.domain = apprRejectDomain;
        this.messageDialogBoxService = messageDialogBoxService;

        this.subscribeToEventQueueService(tipSharedService.appDomain, 'RECORD_CHANGED', ()=> {
            // TODO: Fix hlog usage - $log.info( 'recordChanged' );
        } );
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    clearQuery() {
        // TODO: Fix hlog usage - $log.info( 'clearQuery' );
        // this.domain.queryData = {};
        // this.domain.queryData.usingChildren = false;
        this.domain.active = true;
        this.domain.queryData = {
            usingChildren: false
        };
    }

    queryData() {
        // TODO: Fix hlog usage - $log.info( 'queryData' );
        let params = {
            "apprRejectQuery": {
                "apprRejectReason": this.domain.queryData.apprRejectReason,
                "apprRejectDesc":   this.domain.queryData.apprRejectDesc,
                "appliesToCa":      this.domain.queryData.appliesToCa,
                "appliesToCh":      this.domain.queryData.appliesToCh,
                "appliesToDm":      this.domain.queryData.appliesToDm,
                "appliesToNc":      this.domain.queryData.appliesToNc 
            },
            "rStatus":      this.domain.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
            "queryLbu":     this.domain.queryData.usingChildren
        };
        this.convertBooleanQueryDataToString(params.apprRejectQuery, this.domain.booleanFields);
        this.apprRejectQueryService.getApprRejectList( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'apprRejectList: ', data );
                if ( data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.apprRejectList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = {};
                    this.navToListTab();
                }
            } );
    }

    convertBooleanQueryDataToString(params, booleanFields) {
        booleanFields.forEach(dataField => {
            params[dataField] = this.domain.queryData[dataField] != null ?  (this.domain.queryData[dataField] ? 'T' : 'F') : null;
        });
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }

}

