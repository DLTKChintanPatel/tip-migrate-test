'use strict';
import {WorkOrderTypeCommonController} from "../workOrderTypeCommon.controller";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {Component, OnDestroy, OnInit} from "@angular/core";
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {WorkOrderTypeDomain} from "../workOrderType.domain";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {WorkOrderTypeQueryService} from "./workOrderTypeQuery.service";
import {WorkOrderTypeListRequestDTO} from "src/sm_client/app/common/dataservice/dto/workOrderTypeListRequestDTO.model";
import {prepareCheckboxParams, triStateCheckBoxToggled} from "../../../../utils/dxUtils/dxCheckboxUtils";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
    selector: 'work-order-type-query',
    templateUrl: './workOrderTypeQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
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
                tipSharedService: TipSharedService, workOrderTypeDomain: WorkOrderTypeDomain, messageDialogBoxService: MessageDialogBoxService, protected router: Router) {
        super("workOrderTypeQuery", angularDataService, navigationService, workOrderTypeDomain,  messageDialogBoxService, tipSharedService, router);
        this.workOrderTypeQueryService = workOrderTypeQueryService;
        this.angularDataService = angularDataService;
        this.domain = workOrderTypeDomain;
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
