'use strict';

import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GenericCodeMaintenanceQueryComponent } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component";
import { DataSegmentFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { PartNumberFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { WorkOrderFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component";
import { LogEventsDomain } from "../logEvents.domain";
import { LogEventsQueryService } from "./logEventsQuery.service";
import {LogEventsCommonController} from "../logEventsCommon.controller";
import {EventListRequestDTO} from "src/sm_client/app/common/dataservice/dto/eventListRequestDTO.model";
import {LogEventSummaryListRequestDTO} from "src/sm_client/app/common/dataservice/dto/logEventSummaryListRequestDTO.model";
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
        GenericCodeMaintenanceQueryComponent,
        GenericCodeMaintenanceQueryButtonRowComponent,
        PartNumberFindFormComponent,
        WorkOrderFindFormComponent,
        DataSegmentFindFormComponent
    ]
})

export class LogEventsQuery extends LogEventsCommonController implements OnInit, OnDestroy {

    logEventsQueryService: LogEventsQueryService;
    angularDataService: AngularDataService;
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
    }

    ngOnInit(): void {
        super.onInit();
        if (this.logEventsQueryService.cachedEventTypeList) {
            this.eventTypeList = this.logEventsQueryService.cachedEventTypeList;
        } else {
            this.getEventTypeList();
        }
        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.angularDataService.getMRUList("workOrderMRU");
        this.segmentMRUValues = this.angularDataService.getMRUList("segmentMRU");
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
                    this.logEventsQueryService.cachedEventTypeList = this.eventTypeList;
                }
            }
        });
    }

    queryData() : void {
        if (this.domain.queryData.partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.domain.queryData.partNumber);
        }
        if (this.domain.queryData.workOrder) {
            this.angularDataService.addMRUEntry('workOrderMRU', this.domain.queryData.workOrder);
        }
        if (this.domain.queryData.segment) {
            this.angularDataService.addMRUEntry('segmentMRU', this.domain.queryData.segment);
        }
        this.domain.userData = {...this.domain.queryData};
        let params : LogEventSummaryListRequestDTO = {
            "partNumber": this.domain.queryData.partNumber,
            "serialNumber": this.domain.queryData.serialNumber,
            "workOrder": this.domain.queryData.workOrder,
            "eventType": this.domain.queryData.eventType,
            "segment": this.domain.queryData.segment,
            "segmentResult": this.domain.queryData.segmentResult,
            "rStatus": this.domain.queryData.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit
        };
        this.logEventsQueryService.getLogEventSummaryList(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.domain.activeQuery = this.domain.queryData.active;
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
            this.domain.queryData.partNumber = selectedRows[0].partNumber;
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
            this.domain.queryData.workOrder = rowData.workOrder;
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
            this.domain.queryData.segment = selectedRows[0].label;
        }
    }
}

