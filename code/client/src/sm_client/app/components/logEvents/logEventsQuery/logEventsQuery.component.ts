// LINT_TAG 34C11B64AF78A489B0E6BA89C3B751BE02654A3A90316BF0191C7DC24760AF25
'use strict';

import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../baseComponent.controller";
import { GenericCodeMaintenanceQueryComponent } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component";
import { CODE_MAINTENANCE_TABS } from "../../common/enums-angular";
import { DataSegmentFindFormComponent } from "../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { PartNumberFindFormComponent } from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { PoNumberFindFormComponent } from "../../common/findFormAngular/poNumberFindForm/poNumberFindForm.component";
import { WorkOrderFindFormComponent } from "../../common/findFormAngular/workOrderFindForm/workOrderFindForm.component";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import { LogEventsDomain } from "../logEvents.domain";
import { LogEventsQueryService } from "./logEventsQuery.service";

@Component({
    selector: 'log-events-query',
    templateUrl: './logEventsQuery.html'
})

export class LogEventsQuery extends BaseComponentController implements OnInit, OnDestroy {

    logEventsQueryService: LogEventsQueryService;
    dataService: DataService;
    vari: any[];
    domain: LogEventsDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    eventTypeList = [ '' ];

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


    constructor(logEventsQueryService: LogEventsQueryService,
        logEventsDomain: LogEventsDomain,
        messageDialogBoxService: MessageDialogBoxService,
        dataService: DataService,
        uiRouter: UIRouter,
        tipSharedService: TipSharedService) {
        super("logEventsQuery", dataService, uiRouter, logEventsDomain, tipSharedService);
        this.logEventsQueryService = logEventsQueryService;
        this.dataService = dataService;
        this.domain = logEventsDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    /*
    constructor(logEventsQueryService, dataService, $state, logEventsDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService, $compile, eventsdomain) {
        super(logEventsQueryService, dataService, $state, logEventsDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService, $compile, eventsdomain);
        this.scope = $scope;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.logEventsQueryService = logEventsQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain = logEventsDomain;
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");
        this.segmentMRUValues = this.dataService.getMRUList("segmentMRU");
        this.eventTypeList = [ '' ];
        this.findFormLoaded = {};
        this.getEventTypeList();
    }
    */

    

    getEventTypeList() {
        let params = {
            "eventType": null,
            "description": null,
            "rStatus": 'A',
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getEventList(params).subscribe(data => {
            if (data.data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.data.eventList) {
                    this.eventTypeList = data.data.eventList.map(event => event.eventType);
                    this.eventTypeList = this.eventTypeList.sort((a, b) => a > b ? 1 : -1);
                    this.eventTypeList.splice(0, 0, '');
                }
            }
        });
    }

    
    clearQuery() {
       /* this.domain.queryData = {}; todo:  clear query data   */
        this.domain.active = true;
    }
    *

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
        let params = {
            "partNumber": this.domain.queryData.partNumber,
            "serialNumber": this.domain.queryData.serialNumber,
            "workOrder": this.domain.queryData.workOrder,
            "eventType": this.domain.queryData.eventType,
            "segment": this.domain.queryData.segment,
            "segmentResult": this.domain.queryData.segmentResult,
            "rStatus": this.domain.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit
        };
        return this.dataService.getLogEventSummaryList(params).subscribe(result => result.data).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.activeQuery = this.domain.active;
                this.domain.originalGridData = data.summaryList;
                this.domain.currentRecordIndex = null;
                this.domain.currentSelectedRecord = null;
                /*
                this.scope.$emit('UPDATE_INTERVAL_CONTROL_GRID');
                this.navToListTab();
                */
               
                this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
            }
        });
    }

    
    openPartNumberFindForm() {
        this.partNumberFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    

    partNumberFindFormGridClickOK(selectedRows) {
        this.domain.queryData.partNumber = selectedRows[0].partNumber;
    }

    
    openWorkOrderFindForm() {
        this.workOrderFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    selectWorkOrderFind(rowData) {
        this.domain.queryData.workOrder = rowData[0].workOrder;
    }

    
    openDataSegmentFindForm() {
        

        setTimeout(() => {
            let params = {
                "appliesTo": 'fleetManagement'
            };
            this.dataSegmentFindForm.loadComponent().then(component => {
                component.showFindForm(params);
            });
        }, 0);


    }
    
    dataSegmentFindFormGridClickOK(selectedRows) {
        this.domain.queryData.segment = selectedRows[0].segment;
    }
    
    
}


