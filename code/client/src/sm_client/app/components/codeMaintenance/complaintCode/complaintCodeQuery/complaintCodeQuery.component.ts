'use strict';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { ComplaintCodeQueryService } from './complaintCodeQuery.service';
import {ComplaintCodeDomain} from '../complaintCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import { ComplaintCodeCommonController } from '../complaintCodeCommon.controller';
import {ComplaintCodeListRequestDTO} from "src/sm_client/app/common/dataservice/dto/complaintCodeListRequestDTO.model";
import { Router } from '@angular/router';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
    selector: 'complaint-code-query',
    templateUrl: './complaintCodeQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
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
                navigationService : NavigationService, tipSharedService: TipSharedService, messageDialogBoxService: MessageDialogBoxService, router: Router) {
        super("complaintCodeQuery", angularDataService, navigationService, complaintCodeDomain, messageDialogBoxService, tipSharedService, router);
        this.complaintCodeQueryService = complaintCodeQueryService;
        this.angularDataService = angularDataService;
        this.domain = complaintCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    clearQuery() {
        this.domain.queryData = {
            "usingChildren": false,
            "complaintCode": "",
            "complaintDesc": "",
        }
        this.domain.active = true;
    }

    queryData() {
        let params : ComplaintCodeListRequestDTO = {
            complaintCode : this.domain.queryData.complaintCode,
            complaintDesc : this.domain.queryData.complaintDesc,
            rStatus :       this.domain.active == true ? "A" : "I",
            businessUnit:  this.userData.businessUnit,
            queryLbu:      this.domain.queryData.usingChildren
        };
        this.complaintCodeQueryService.getComplaintCodeList( params )
            .subscribe( data => {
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