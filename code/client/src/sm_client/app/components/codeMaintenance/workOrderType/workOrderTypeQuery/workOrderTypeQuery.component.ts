// LINT_TAG D02E6EECE23824741B63F553A59B8E7D3F3BD68BACB242B56CC7014B881CB2FF
'use strict';
import $log from 'hlog';
import {WorkOrderTypeCommonController} from "../workOrderTypeCommon.controller";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from "../../../../common/dataservice/dataService";
import {UIRouter} from "@uirouter/angular";
import {Component, Inject, OnDestroy, OnInit} from "@angular/core";
import {WorkOrderTypeDomain} from "../workOrderType.domain";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {WorkOrderTypeQueryService} from "./workOrderTypeQuery.service";
import {WorkOrderTypeListRequestDTO} from "../../../../common/dataservice/dto/workOrderTypeListRequestDTO.model";
import {prepareCheckboxParams, triStateCheckBoxToggled} from "../../../../utils/dxUtils/dxCheckboxUtils";

@Component({
    selector: 'work-order-type-query',
    templateUrl: './workOrderTypeQuery.html',
})

export class WorkOrderTypeQuery extends WorkOrderTypeCommonController implements OnInit, OnDestroy {
    workOrderTypeQueryService: WorkOrderTypeQueryService
    dataService: DataService;
    domain: WorkOrderTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];
    constructor(workOrderTypeQueryService: WorkOrderTypeQueryService, dataService: DataService, uiRouter : UIRouter,
                tipSharedService: TipSharedService, workOrderTypeDomain: WorkOrderTypeDomain, messageDialogBoxService: MessageDialogBoxService) {
        super("workOrderTypeQuery", dataService, uiRouter, workOrderTypeDomain,  messageDialogBoxService, tipSharedService);
        this.workOrderTypeQueryService = workOrderTypeQueryService;
        this.dataService = dataService;
        this.domain = workOrderTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject
    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", (event) => {
            $log.info( 'recordChanged' );
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    clearQuery() {
        $log.info( 'clearQuery' );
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
        $log.info( 'queryData' );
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
                $log.info( 'getWorkOrderTypeList: ', data );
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
