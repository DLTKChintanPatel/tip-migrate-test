// LINT_TAG 34C11B64AF78A489B0E6BA89C3B751BE02654A3A90316BF0191C7DC24760AF25
'use strict';

import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GenericCodeMaintenanceQueryComponent } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component";
import { CODE_MAINTENANCE_TABS } from "../../common/enums-angular";
import { DataSegmentFindFormComponent } from "../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { PartNumberFindFormComponent } from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { WorkOrderFindFormComponent } from "../../common/findFormAngular/workOrderFindForm/workOrderFindForm.component";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import { LogEventsDomain } from "../logEvents.domain";
import { LogEventsQueryService } from "./logEventsQuery.service";
import {LogEventsCommonController} from "../logEventsCommon.controller";
import {EventListRequestDTO} from "../../../common/dataservice/dto/eventListRequestDTO.model";
import {FailureModeUpdateRequestDTO} from "../../../common/dataservice/dto/failureModeUpdateRequestDTO.model";

@Component({
    selector: 'log-events-query',
    templateUrl: './logEventsQuery.html'
})

export class LogEventsQuery extends LogEventsCommonController implements OnInit, OnDestroy {

    logEventsQueryService: LogEventsQueryService;
    dataService: DataService;
    vari: any[];
    domain: LogEventsDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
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


    constructor(logEventsQueryService: LogEventsQueryService, logEventsDomain: LogEventsDomain, tipSharedService: TipSharedService) {
        super("logEventsQuery", logEventsDomain, tipSharedService);
        this.logEventsQueryService = logEventsQueryService;
        this.domain = logEventsDomain;
        this.dataService = tipSharedService.dataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.uiRouter = tipSharedService.uiRouter;
        this.vari = this.dataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
        this.getEventTypeList();
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");
        this.segmentMRUValues = this.dataService.getMRUList("segmentMRU");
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
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.eventList) {
                    this.eventTypeList = data.eventList.map(event => event.eventType);
                    this.eventTypeList = this.eventTypeList.sort((a, b) => a > b ? 1 : -1);
                    this.eventTypeList.splice(0, 0, '');
                }
            }
        });
    }

    queryData() {
        if (this.domain.queryData.partNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.domain.queryData.partNumber);
        }
        if (this.domain.queryData.workOrder) {
            this.dataService.addMRUEntry('workOrderMRU', this.domain.queryData.workOrder);
        }
        if (this.domain.queryData.segment) {
            this.dataService.addMRUEntry('segmentMRU', this.domain.queryData.segment);
        }
        let params :  = {
            "partNumber": this.domain.queryData.partNumber,
            "serialNumber": this.domain.queryData.serialNumber,
            "workOrder": this.domain.queryData.workOrder,
            "eventType": this.domain.queryData.eventType,
            "segment": this.domain.queryData.segment,
            "segmentResult": this.domain.queryData.segmentResult,
            "rStatus": this.domain.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit
        };
        return this.logEventsQueryService.getLogEventSummaryList(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.domain.activeQuery = this.domain.active;
                this.domain.originalGridData = data.summaryList;
                this.domain.currentRecordIndex = null;
                this.domain.currentSelectedRecord = null;
                this.domain.dispatchEvent("UPDATE_INTERVAL_CONTROL_GRID")
                this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
            }
        });
    }

    openPartNumberFindForm() {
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
                element.showFindForm();
            })
        }, 0);
    }

    selectWorkOrderFind(rowData) : void {
        if (rowData) {
            this.domain.queryData.workOrder = rowData.workOrder;
        }
    }

    openDataSegmentFindForm() {
        setTimeout(() => {
            this.dataSegmentFindForm.loadComponent().then(component => {
                let params = {
                    "appliesTo": 'fleetManagement'
                };
                component.showFindForm(params);
            });
        }, 0);
    }

    dataSegmentFindFormGridClickOK(selectedRows) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.queryData.segment = selectedRows[0].label;
        }
    }
}


