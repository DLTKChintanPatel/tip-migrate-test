'use strict';

import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { Router } from '@angular/router';
// MIGRATION: Replacing UI-Router with NavigationService
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GenericCodeMaintenanceQueryComponent } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component";
import { DataSegmentFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { PartNumberFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { WorkOrderFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component";
import { LoginIdFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { LogEventsDomain } from "../logEvents.domain";
import { LogEventsQueryService } from "./logEventsQuery.service";
import {LogEventsCommonController} from "../logEventsCommon.controller";
import {EventListRequestDTO} from "src/sm_client/app/common/dataservice/dto/eventListRequestDTO.model";
import {LogEventSummaryListRequestDTO} from "src/sm_client/app/common/dataservice/dto/logEventSummaryListRequestDTO.model";
import * as lodash from 'lodash';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { CommonModule } from '@angular/common';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
@Component({
    selector: 'log-events-query',
    templateUrl: './logEventsQuery.html',
    standalone: true,
    imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceComponent,
    GenericCodeMaintenanceQueryComponent,
    GenericCodeMaintenanceQueryButtonRowComponent,
    PartNumberFindFormComponent,
    WorkOrderFindFormComponent,
    DataSegmentFindFormComponent,
    LoginIdFindFormComponent
  ]
})

export class LogEventsQuery extends LogEventsCommonController implements OnInit, OnDestroy {

    logEventsQueryService: LogEventsQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: LogEventsDomain;
    navigationService: NavigationService;
    eventTypeList = [ '' ];
    partNumberMRUValues: string[];
    workOrderMRUValues: string[];
    segmentMRUValues: string[];

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    workOrderFindForm = new LazyLoadedChildHelper<WorkOrderFindFormComponent>();
    @ViewChild(WorkOrderFindFormComponent) set workOrderFindFormInit(e: WorkOrderFindFormComponent) {
        this.workOrderFindForm.componentSetter(e);
    }

    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(e: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(e);
    }

    dataSegmentFindForm = new LazyLoadedChildHelper<DataSegmentFindFormComponent>();
    @ViewChild(DataSegmentFindFormComponent) set dataSegmentFindFormInit(element: DataSegmentFindFormComponent) {
		this.dataSegmentFindForm.componentSetter(element)
	}

    constructor(logEventsQueryService: LogEventsQueryService, logEventsDomain: LogEventsDomain, tipSharedService: TipSharedService, protected router: Router) {
        super("logEventsQuery", logEventsDomain, tipSharedService, router);
        this.logEventsQueryService = logEventsQueryService;
        this.domain = logEventsDomain;
        this.angularDataService = tipSharedService.angularDataService;
        // Removed UI-Router reference - replaced with NavigationService
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
        this.getEventTypeList();
        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.angularDataService.getMRUList("workOrderMRU");
        this.segmentMRUValues = this.angularDataService.getMRUList("segmentMRU");
        this.eventTypeList = [ '' ];
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    getEventTypeList() : void {
        let params : EventListRequestDTO = {
            "eventType": null,
            "description": null,
            "rStatus": 'A',
            "businessUnit": this.userData.businessUnit
        };
        this.logEventsQueryService.getEventList(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                if (data.eventList) {
                    this.eventTypeList = data.eventList.map(event => event.eventType);
                    this.eventTypeList = this.eventTypeList.sort((a, b) => a > b ? 1 : -1);
                    this.eventTypeList.splice(0, 0, '');
                }
            }
        });
    }

    queryData() : void {
        if (this.domain.userData.partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.domain.userData.partNumber);
        }
        if (this.domain.userData.workOrder) {
            this.angularDataService.addMRUEntry('workOrderMRU', this.domain.userData.workOrder);
        }
        if (this.domain.userData.segment) {
            this.angularDataService.addMRUEntry('segmentMRU', this.domain.userData.segment);
        }
        let params : LogEventSummaryListRequestDTO = {
            "partNumber": this.domain.userData.partNumber,
            "serialNumber": this.domain.userData.serialNumber,
            "workOrder": this.domain.userData.workOrder,
            "eventType": this.domain.userData.eventType,
            "segment": this.domain.userData.segment,
            "segmentResult": this.domain.userData.segmentResult,
            "rStatus": this.domain.userData.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit
        };
        this.logEventsQueryService.getLogEventSummaryList(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.domain.activeQuery = this.domain.active;
                this.domain.originalGridData = data.summaryList;
                this.domain.currentRecordIndex = -1;
                this.domain.currentSelectedRecord = null;
                this.domain.dispatchEvent("UPDATE_INTERVAL_CONTROL_GRID");
                this.navToListTab();
            }
        });
    }

    openPartNumberFindForm() : void {
        setTimeout(() => {
            this.partNumberFindForm.loadComponent().then(element => {
                let params = {
                    "forceTraceBySerialNumber": 'T'
                };
                element.showFindForm(false, params);
            })
        }, 0);

    }

    partNumberFindFormGridClickOK(selectedRows) : void {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.userData.partNumber = selectedRows[0].partNumber;
        }
    }

    openWorkOrderFindForm() : void {
        setTimeout(() => {
            this.workOrderFindForm.loadComponent().then(element => {
                element.showFindForm(false, false, "parent");
            })
        }, 0);
    }

    selectWorkOrderFind(rowData) : void {
        if (rowData) {
            this.domain.userData.workOrder = rowData.workOrder;
        }
    }

    openDataSegmentFindForm() : void {
        setTimeout(() => {
            this.dataSegmentFindForm.loadComponent().then(component => {
                let params = {
                    "appliesTo": 'fleetManagement'
                };
                component.showFindForm(params);
            });
        }, 0);
    }

    dataSegmentFindFormGridClickOK(selectedRows) : void {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.userData.segment = selectedRows[0].label;
        }
    }
}

