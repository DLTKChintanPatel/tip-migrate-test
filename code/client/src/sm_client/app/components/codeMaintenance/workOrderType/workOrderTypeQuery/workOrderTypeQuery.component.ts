'use strict';
import {WorkOrderTypeCommonController} from "../workOrderTypeCommon.controller";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {Component, OnDestroy, OnInit, ChangeDetectionStrategy, signal, ChangeDetectorRef} from "@angular/core";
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
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class WorkOrderTypeQuery extends WorkOrderTypeCommonController implements OnInit, OnDestroy {
    // Signal properties
    queryData = signal<any>({
        usingChildren: false,
        workOrderType: "",
        workOrderTypeDesc: "",
        autoAssignSerialNumbers: undefined,
        suppressAutoCreateTc: undefined,
        updateUidOnReassign: undefined
    });
    active = signal<boolean>(true);

    // Non-signal properties
    workOrderTypeQueryService: WorkOrderTypeQueryService
    angularDataService: AngularDataService;
    domain: WorkOrderTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    constructor(workOrderTypeQueryService: WorkOrderTypeQueryService, angularDataService: AngularDataService, navigationService : NavigationService,
                tipSharedService: TipSharedService, workOrderTypeDomain: WorkOrderTypeDomain, messageDialogBoxService: MessageDialogBoxService, protected router: Router,
                private readonly cdr: ChangeDetectorRef) {
        super("workOrderTypeQuery", angularDataService, navigationService, workOrderTypeDomain,  messageDialogBoxService, tipSharedService, router);
        this.workOrderTypeQueryService = workOrderTypeQueryService;
        this.angularDataService = angularDataService;
        this.domain = workOrderTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
    }

    ngOnInit(): void {
        super.onInit();

        // Sync from domain to signals
        if (this.domain.queryData) {
            this.queryData.set({
                usingChildren: this.domain.queryData.usingChildren || false,
                workOrderType: this.domain.queryData.workOrderType || "",
                workOrderTypeDesc: this.domain.queryData.workOrderTypeDesc || "",
                autoAssignSerialNumbers: this.domain.queryData.autoAssignSerialNumbers,
                suppressAutoCreateTc: this.domain.queryData.suppressAutoCreateTc,
                updateUidOnReassign: this.domain.queryData.updateUidOnReassign
            });
        }

        if (this.domain.active !== undefined) {
            this.active.set(this.domain.active);
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    // Helper methods for updating query data
    onQueryDataChange(property: string, event: any, isCheckbox: boolean = false): void {
        if (isCheckbox) {
            this.checkBoxToggled(event);
            this.updateQueryDataProperty(property, event.value);
        } else {
            this.updateQueryDataProperty(property, event);
        }
    }

    updateQueryDataProperty(property: string, value: any): void {
        this.queryData.update(q => {
            q[property] = value;
            return q;
        });
    }

    updateActiveStatus(value: boolean): void {
        this.active.set(value);
    }

    updateUsingChildren(value: boolean): void {
        this.queryData.update(q => {
            q.usingChildren = value;
            return q;
        });
    }

    clearQuery() {
        this.queryData.set({
            usingChildren: false,
            workOrderType: "",
            workOrderTypeDesc: "",
            autoAssignSerialNumbers: undefined,
            suppressAutoCreateTc: undefined,
            updateUidOnReassign: undefined
        });
        this.active.set(true);

        // Sync back to domain
        this.domain.queryData = this.queryData();
        this.domain.active = this.active();
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }

    queryDataClicked() {
        // Sync signals back to domain before API call
        const currentQueryData = this.queryData();
        this.domain.queryData = currentQueryData;
        this.domain.active = this.active();

        let params : WorkOrderTypeListRequestDTO = {
            "workOrderType":           currentQueryData.workOrderType,
            "workOrderTypeDesc":       currentQueryData.workOrderTypeDesc,
            "autoAssignSerialNumbers": prepareCheckboxParams(currentQueryData, "autoAssignSerialNumbers"),
            "suppressAutoCreateTc":    prepareCheckboxParams(currentQueryData, "suppressAutoCreateTc"),
            "updateUidOnReassign":     prepareCheckboxParams(currentQueryData, "updateUidOnReassign"),
            "rStatus":                 this.active() == true ? "A" : "I",
            "businessUnit":            this.userData.businessUnit,
            "queryLbu":                currentQueryData.usingChildren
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
                this.cdr.markForCheck();
            } );
    }
}
