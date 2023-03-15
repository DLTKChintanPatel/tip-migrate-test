// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {UIRouter} from '@uirouter/angular';
import { TraceableElementTransactionsQueryService } from './traceableElementTransactionsQuery.service';
import {TraceableElementTransactionsDomain} from '../traceableElementTransactions.domain';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { MessageDialogBoxAngularService } from 'src/sm_client/app/components/messageDialogBoxAngular/messageDialogBoxAngular.service';
import { TraceElemTransactionsQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/traceElemTransactionsQueryRequestDTO.model';

@Component({
	selector: 'traceable-element-transactions-query',
	templateUrl: './traceableElementTransactionsQuery.html'
  })
export class TraceableElementTransactionsQuery extends BaseComponentController implements OnInit, OnDestroy {
    traceableElementTransactionsQueryService: TraceableElementTransactionsQueryService;
    dataService: DataService;
    vari: any[];
    domain: TraceableElementTransactionsDomain;
    messageDialogBoxAngularService: MessageDialogBoxAngularService;
    uiRouter: UIRouter;
    

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(traceableElementTransactionsQueryService: TraceableElementTransactionsQueryService, 
            traceableElementTransactionsDomain: TraceableElementTransactionsDomain, tipSharedService: TipSharedService) {
        super("traceableElementTransactionsQuery", tipSharedService.dataService, tipSharedService.uiRouter, traceableElementTransactionsDomain, tipSharedService);
        
        this.traceableElementTransactionsQueryService = traceableElementTransactionsQueryService;
        this.dataService = tipSharedService.dataService;
        this.domain = traceableElementTransactionsDomain;
        this.messageDialogBoxAngularService = tipSharedService.messageDialogBoxAngularService;
        this.uiRouter = tipSharedService.uiRouter;
        this.vari = this.dataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(){
        if (this.domain.queryData.workOrder) {
            this.dataService.addMRUEntry('workOrderMRU', this.domain.queryData.workOrder);
        }
        if (this.domain.queryData.partNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.domain.queryData.partNumber);
        }
        if (this.domain.queryData.workCenter) {
            this.dataService.addMRUEntry('workCenterMRU', this.domain.queryData.workCenter);
        }
        if (this.domain.queryData.ncNumber) {
            this.dataService.addMRUEntry('ncNumberMRU', this.domain.queryData.ncNumber);
        }
        if (this.domain.queryData.supplier) {
            this.dataService.addMRUEntry('supplierMRU', this.domain.queryData.supplier);
        }
        if (this.domain.queryData.prevWorkOrder) {
            this.dataService.addMRUEntry('workOrderMRU', this.domain.queryData.prevWorkOrder);
        }
        if (this.domain.queryData.component) {
            this.dataService.addMRUEntry('partNumberMRU', this.domain.queryData.component);
        }
        let params:TraceElemTransactionsQueryRequestDTO = {
            "businessUnit":                this.userData.businessUnit,
            "rStatus":                     this.domain.queryData.rstatus == "T" ? "A" : "I",
            "serialNumber":                this.domain.queryData.serialNumber,
            "dateCode":                    this.domain.queryData.dateCode,
            "lotCode":                     this.domain.queryData.lotCode,
            "heatCode":                    this.domain.queryData.heatCode,
            "traceCode":                   this.domain.queryData.traceCode,
            "partNumber":                  this.domain.queryData.partNumber,
            "workOrder":                   this.domain.queryData.workOrder,
            "prevWorkOrder":               this.domain.queryData.prevWorkOrder,
            "workCenter":                  this.domain.queryData.workCenter,
            "factoryCode":                 this.domain.queryData.factoryCode,
            "locationCode":                this.domain.queryData.locationCode,
            "toolNumber":                  this.domain.queryData.toolNumber,
            "sequenceNumber":              this.domain.queryData.sequenceNumber,
            "operator":                    this.domain.queryData.operator,
            "queueHours":                  this.domain.queryData.queueHours,
            "partRevision":                this.domain.queryData.partRevision,
            "inspectionPartRevision":      this.domain.queryData.inspectionPartRevision,
            "operationCode":               this.domain.queryData.operationCode,
            "stepOrder":                   this.domain.queryData.stepOrder,
            "subStepOrder":                this.domain.queryData.subStepOrder,
            "engineering":                 this.domain.queryData.engineering == true ? "T" : (this.domain.queryData.engineering == false) ? "F" : undefined,
            "manufacturing":               this.domain.queryData.manufacturing == true ? "T" : (this.domain.queryData.manufacturing == false) ? "F" : undefined,
            "phantom":                     this.domain.queryData.phantom == true ? "T" : (this.domain.queryData.phantom == false) ? "F" : undefined,
            "inspection":                  this.domain.queryData.inspection == true ? "T" : (this.domain.queryData.inspection == false) ? "F" : undefined,
            "manuf":                       this.domain.queryData.manuf == true ? "T" : (this.domain.queryData.manuf == false) ? "F" : undefined,
            "osp":                         this.domain.queryData.osp == true ? "T" : (this.domain.queryData.osp == false) ? "F" : undefined,
            "nextOperationCode":           this.domain.queryData.nextOperationCode,
            "nextOperationStepOrder":      this.domain.queryData.nextOperationStepOrder,
            "nextOperationSubStepOrder":   this.domain.queryData.nextOperationSubStepOrder,
            "dateOfOperationFrom":         this.domain.queryData.dateOfOperationFrom ? dateToFrmtDate(this.domain.queryData.dateOfOperationFrom) : this.domain.queryData.dateOfOperationFrom,
            "dateOfOperationTo":           this.domain.queryData.dateOfOperationTo ? dateToFrmtDate(this.domain.queryData.dateOfOperationTo) : this.domain.queryData.dateOfOperationTo,
            "ncNumber":                    this.domain.queryData.ncNumber,
            "operatorResponsible":         this.domain.queryData.operatorResponsible,
            "defectCode":                  this.domain.queryData.defectCode,
            "referenceDesignator":         this.domain.queryData.referenceDesignator,
            "defectQuantity":              this.domain.queryData.defectQuantity,
            "component":                   this.domain.queryData.component,
            "supplier":                    this.domain.queryData.supplier,
            "siteCode":                    this.domain.queryData.siteCode,
            "project":                     this.domain.queryData.project,
            "routingTempUsed":             this.domain.queryData.routingTempUsed,
            "routingTempRev":              this.domain.queryData.routingTempRev,
            "planner":                     this.domain.queryData.planner,
            "dateReleasedFrom":            this.domain.queryData.dateReleasedFrom ? dateToFrmtDate(this.domain.queryData.dateReleasedFrom) : this.domain.queryData.dateReleasedFrom,
            "dateReleasedTo":              this.domain.queryData.dateReleasedTo ? dateToFrmtDate(this.domain.queryData.dateReleasedTo) : this.domain.queryData.dateReleasedTo,
            "dateCompletionScheduledFrom": this.domain.queryData.dateCompletionScheduledFrom ? dateToFrmtDate(this.domain.queryData.dateCompletionScheduledFrom) : this.domain.queryData.dateCompletionScheduledFrom,
            "dateCompletionScheduledTo":   this.domain.queryData.dateCompletionScheduledTo ? dateToFrmtDate(this.domain.queryData.dateCompletionScheduledTo) : this.domain.queryData.dateCompletionScheduledTo,
            "workOrderStatus":             this.domain.queryData.workOrderStatus,
            "priority":                    this.domain.queryData.priority,
            "workShift":                   this.domain.queryData.workShift,
            "groupNumber":                 this.domain.queryData.groupNumber
        };
        this.traceableElementTransactionsQueryService.getTraceElemTransactionsQueryResult(params).subscribe(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                this.messageDialogBoxAngularService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.clear();
                this.domain.gridSettings = {};
                this.domain.originalGridData = data.traceElementTransactionsList || [];
                this.domain.currentSelectedRecord = {};
                // this.domain.transDataGridResults = null;
                // this.domain.saveDataDisable = true;
                // this.domain.createNewDisable = false;
                // this.domain.deleteDisable = false;
                // this.domain.dataChanged = false;
                this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
            }
        });
        // Add your query logic here

        // Use following method to navigate to list tab
        
    }

}
