// LINT_TAG D02E6EECE23824741B63F553A59B8E7D3F3BD68BACB242B56CC7014B881CB2FF
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import {WorkOrderTypeCommonController} from "../workOrderTypeCommon.controller";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {Component, Inject, OnDestroy, OnInit} from "@angular/core";
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {WorkOrderTypeDomain} from "../workOrderType.domain";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {WorkOrderTypeQueryService} from "./workOrderTypeQuery.service";
import {WorkOrderTypeListRequestDTO} from "src/sm_client/app/common/dataservice/dto/workOrderTypeListRequestDTO.model";
import {prepareCheckboxParams, triStateCheckBoxToggled} from "../../../../utils/dxUtils/dxCheckboxUtils";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'work-order-type-query',
    templateUrl: './workOrderTypeQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,        FormsModule
    ]
})

export class WorkOrderTypeQuery extends WorkOrderTypeCommonController implements OnInit, OnDestroy {
    workOrderTypeQueryService: WorkOrderTypeQueryService
    angularDataService: AngularDataService;
    domain: WorkOrderTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    constructor(workOrderTypeQueryService: WorkOrderTypeQueryService, angularDataService: AngularDataService, navigationService : NavigationService,
                tipSharedService: TipSharedService, workOrderTypeDomain: WorkOrderTypeDomain, messageDialogBoxService: MessageDialogBoxService) {
        super("workOrderTypeQuery", angularDataService, navigationService, workOrderTypeDomain,  messageDialogBoxService, tipSharedService);
        this.workOrderTypeQueryService = workOrderTypeQueryService;
        this.angularDataService = angularDataService;
        this.domain = workOrderTypeDomain;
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
            usingChildren: false,
            workOrderType: "",
            workOrderTypeDesc: ""
        };
        this.domain.active = true;
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }

    queryData() {
        // TODO: Fix hlog usage - $log.info( 'queryData' );
        let params : WorkOrderTypeListRequestDTO = {
            "workOrderType":           this.domain.queryData.workOrderType,
            "workOrderTypeDesc":       this.domain.queryData.workOrderTypeDesc,
            "autoAssignSerialNumbers": prepareCheckboxParams(this.domain.queryData, "autoAssignSerialNumbers"),
            "suppressAutoCreateTc":    prepareCheckboxParams(this.domain.queryData, "suppressAutoCreateTc"),
            "updateUidOnReassign":     prepareCheckboxParams(this.domain.queryData, "updateUidOnReassign"),
            "rStatus":                 this.domain.active == true ? "A" : "I",
            "businessUnit":            this.userData.businessUnit,
            "queryLbu":                this.domain.queryData.usingChildren
        };
        this.workOrderTypeQueryService.getWorkOrderTypeList( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'getWorkOrderTypeList: ', data );
                if ( data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.workRecordList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
}
