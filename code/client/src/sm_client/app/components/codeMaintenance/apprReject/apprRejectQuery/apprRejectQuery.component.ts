'use strict';
import { ApprRejectCommonController } from '../apprRejectCommon.controller';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {  ApprRejectQueryService } from './apprRejectQuery.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ApprRejectDomain } from '../apprReject.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { triStateCheckBoxToggled } from '../../../../utils/dxUtils/dxCheckboxUtils';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
	selector: 'appr-reject-query',
	templateUrl: './apprRejectQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule,
        TipAttributeDirectivesModule,
        TipTrimSpaceModule,
    ]
})

export class ApprRejectQuery extends ApprRejectCommonController implements OnInit, OnDestroy {

    apprRejectQueryService:  ApprRejectQueryService;
    domain: ApprRejectDomain;
    messageDialogBoxService: MessageDialogBoxService;

    constructor(apprRejectQueryService:  ApprRejectQueryService, apprRejectDomain: ApprRejectDomain, navigationService: NavigationService,
        tipSharedService: TipSharedService, router: Router) {
        super('apprRejectQuery', navigationService, apprRejectDomain, tipSharedService, router);

        this.apprRejectQueryService = apprRejectQueryService;
        this.domain = apprRejectDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;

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
        // this.domain.queryData = {};
        // this.domain.queryData.usingChildren = false;
        this.domain.active = true;
        this.domain.queryData = {
            usingChildren: false
        };
    }

    queryData() {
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

