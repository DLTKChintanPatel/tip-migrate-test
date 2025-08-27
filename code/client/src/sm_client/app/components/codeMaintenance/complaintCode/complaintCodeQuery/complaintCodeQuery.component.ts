// LINT_TAG 496187ACBF2ACF6B0E23378C524EE5C22542B2C9D4BC4F959A0BF02E21074FFF
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { Component, OnInit, OnDestroy, Inject} from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { ComplaintCodeQueryService } from './complaintCodeQuery.service';
import {ComplaintCodeDomain} from '../complaintCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import { ComplaintCodeCommonController } from '../complaintCodeCommon.controller';
import {ComplaintCodeListRequestDTO} from "src/sm_client/app/common/dataservice/dto/complaintCodeListRequestDTO.model";

@Component({
    selector: 'complaint-code-query',
    templateUrl: './complaintCodeQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,        FormsModule
    ]
})
export class ComplaintCodeQuery extends ComplaintCodeCommonController implements OnInit, OnDestroy {
    complaintCodeQueryService: ComplaintCodeQueryService;
    angularDataService: AngularDataService;
    domain: ComplaintCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    constructor( complaintCodeQueryService: ComplaintCodeQueryService, angularDataService: AngularDataService, complaintCodeDomain: ComplaintCodeDomain,
                navigationService : NavigationService, tipSharedService: TipSharedService, messageDialogBoxService: MessageDialogBoxService) {
        super("complaintCodeQuery", angularDataService, navigationService, complaintCodeDomain, messageDialogBoxService, tipSharedService);
        this.complaintCodeQueryService = complaintCodeQueryService;
        this.angularDataService = angularDataService;
        this.domain = complaintCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject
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
            "usingChildren": false,
            "complaintCode": "",
            "complaintDesc": "",
        }
        this.domain.active = true;
    }

    queryData() {
        // TODO: Fix hlog usage - $log.info( 'queryData' );
        let params : ComplaintCodeListRequestDTO = {
            complaintCode : this.domain.queryData.complaintCode,
            complaintDesc : this.domain.queryData.complaintDesc,
            rStatus :       this.domain.active == true ? "A" : "I",
            businessUnit:  this.userData.businessUnit,
            queryLbu:      this.domain.queryData.usingChildren
        };
        this.complaintCodeQueryService.getComplaintCodeList( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'getComplaintCodeList: ', data );
                if ( data.message ) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.complaintRecordList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
}

