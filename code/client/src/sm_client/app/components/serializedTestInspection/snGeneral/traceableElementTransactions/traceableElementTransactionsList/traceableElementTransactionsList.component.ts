'use strict';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Router } from '@angular/router';import { TraceableElementTransactionsListService } from './traceableElementTransactionsList.service';
import {TraceableElementTransactionsDomain, TraceableElementTransactionsDomainEventTypes} from '../traceableElementTransactions.domain';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { CodeMaintenanceGridInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { TraceElemTransactionsQueryResponseObj } from 'src/sm_client/app/common/dataservice/dto/traceElemTransactionsQueryResponseObj.model';
import { ShopFloorExecutionDomain } from 'src/sm_client/app/components/shopFloorExecution/shopFloorExecution.domain';
import { SnTransactionsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/snTransactionsRequestDTO.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
	selector: 'traceable-element-transactions-list',
	templateUrl: './traceableElementTransactionsList.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent
    ]
  })
export class TraceableElementTransactionsList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    traceableElementTransactionsListService: TraceableElementTransactionsListService;
    domain: TraceableElementTransactionsDomain;
    sfeDomain: ShopFloorExecutionDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<TraceElemTransactionsQueryResponseObj> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(traceableElementTransactionsListService: TraceableElementTransactionsListService,
            traceableElementTransactionsDomain: TraceableElementTransactionsDomain, tipSharedService: TipSharedService, sfeDomain: ShopFloorExecutionDomain, router: Router) {
        super("traceableElementTransactionsList", tipSharedService.angularDataService, tipSharedService.navigationService, traceableElementTransactionsDomain, tipSharedService, router);

        this.traceableElementTransactionsListService = traceableElementTransactionsListService;

        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.TRACEABLE_ELEMENT_TRANSACTIONS_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.TRACEABLE_ELEMENT_TRANSACTIONS_GRID_GENERIC_NAME;

        this.domain = traceableElementTransactionsDomain;
        this.angularDataService = tipSharedService.angularDataService;

        this.vari = this.angularDataService.languageObject;
        this.sfeDomain = sfeDomain;

        // Initialize objects to prevent undefined errors
        if (!this.domain.currentSelectedRecord) {
            this.domain.currentSelectedRecord = {};
        }
    }
    
    ngOnInit(): void {
        super.onInit();
        var self = this;
        
        this.subscribeToEventQueueService(this.sfeDomain, 'OPERATION_CHANGED', () => {
            self.activateList();
        } );

        self.activateList();

        if(!this.domain.currentSelectedRecord) {
            this.domain.currentSelectedRecord = {};
        }
    }

    activateList() {
        this.domain.currentRecordIndex = 0;
        if (this.domain.isShopFloorTransaction) {
            this.getTransactionsData( );
        } else {
            //TODO for Standalone.
            if (!this.domain.originalGridData) {
                this.domain.originalGridData = [];
            }
        }
    }

    getTransactionsData () {
        let workOrderOperationRecord = this.sfeDomain.currentOperationInfo.woOperationStepRecord || null;
        if (workOrderOperationRecord != null) {
            let params: SnTransactionsRequestDTO = {
                "partNumber":   this.sfeDomain.selectedWorkOrderData.partNumber || null,
                "workOrder":    this.sfeDomain.currentOperationInfo.woOperationStepRecord.workOrder || null,
                "stepOrder":    this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrder || null,
                "subStepOrder": this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrderSub || null,
                "businessUnit": this.userData.businessUnit
            };
            this.traceableElementTransactionsListService.getTransactionsHistory( params )
                .subscribe( data => {
                    if ( data.message && data.messageType == 'ERROR' ) {
                        this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.originalGridData = data.snTransHist;
                        this.clearDomainSelectedRow();
                    }
                });
        } else {
            this.domain.originalGridData = [];
            this.clearDomainSelectedRow();
        }
    }

    clearDomainSelectedRow() {
        this.domain.currentRecordIndex = 0;
        this.domain.currentSelectedRecord = {};
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<TraceElemTransactionsQueryResponseObj, TraceableElementTransactionsDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.traceableElementTransactionsListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
