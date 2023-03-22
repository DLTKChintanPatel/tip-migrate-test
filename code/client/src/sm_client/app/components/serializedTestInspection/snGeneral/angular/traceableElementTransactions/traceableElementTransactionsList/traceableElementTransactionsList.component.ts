// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import $log from 'hlog'
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TraceableElementTransactionsListService } from './traceableElementTransactionsList.service';
import {TraceableElementTransactionsDomain, TraceableElementTransactionsDomainEventTypes} from '../traceableElementTransactions.domain';
import {UIRouter} from '@uirouter/angular';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { CodeMaintenanceGridInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { TraceElemTransactionsQueryResponseObj } from 'src/sm_client/app/common/dataservice/dto/traceElemTransactionsQueryResponseObj.model';
import lodash from 'lodash';
import { ShopFloorExecutionDomain } from 'src/sm_client/app/components/shopFloorExecution/shopFloorExecution.domain';

@Component({
	selector: 'traceable-element-transactions-list',
	templateUrl: './traceableElementTransactionsList.html'
  })
export class TraceableElementTransactionsList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    traceableElementTransactionsListService: TraceableElementTransactionsListService;
    domain: TraceableElementTransactionsDomain;
    sfeDomain: ShopFloorExecutionDomain;
    dataService: DataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<TraceElemTransactionsQueryResponseObj> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(traceableElementTransactionsListService: TraceableElementTransactionsListService, 
            traceableElementTransactionsDomain: TraceableElementTransactionsDomain, tipSharedService: TipSharedService, sfeDomain: ShopFloorExecutionDomain) {
        super("traceableElementTransactionsList", tipSharedService.dataService, tipSharedService.uiRouter, traceableElementTransactionsDomain, tipSharedService);

        this.traceableElementTransactionsListService = traceableElementTransactionsListService;

        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.TRACEABLE_ELEMENT_TRANSACTIONS_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.TRACEABLE_ELEMENT_TRANSACTIONS_GRID_GENERIC_NAME;

        this.domain = traceableElementTransactionsDomain;
        this.dataService = tipSharedService.dataService;

        this.vari = this.dataService.languageObject;
        this.sfeDomain = sfeDomain;
    }
    
    ngOnInit(): void {
        super.onInit();
        var self = this;

        this.subscribeToEventQueueService(this.domain, 'OPERATION_CHANGED', () => {
            self.activateList();
        } );

        self.activateList();

        if(!this.domain.currentSelectedRecord) {
            this.domain.currentSelectedRecord = {};
        }
    }

    activateList() {
        this.domain.currentRecordIndex = 0;
        //this.transGridConfig = this.listGetGridConfig( this );
        //this.currentSelectedRecord = {};

        if (this.domain.isShopFloorTransaction) {//TODO
            this.getTransactionsData( );
        } else {
            //TODO for Standalone.
            if (!this.domain.originalGridData) {
                this.domain.originalGridData = [];
            }
            this.loadMapSource();
        }
    }

    getTransactionsData () {
        let workOrderOperationRecord = this.sfeDomain.currentOperationInfo.woOperationStepRecord|| null;
        if (workOrderOperationRecord != null) {
            let params = {
                "partNumber":   this.sfeDomain.selectedWorkOrderData.partNumber|| null,
                "workOrder":    this.sfeDomain.currentOperationInfo.woOperationStepRecord.workOrder|| null,
                "stepOrder":    this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrder|| null,
                "subStepOrder": this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrderSub|| null,
                "businessUnit": this.userData.businessUnit
            };
            this.traceableElementTransactionsListService.getTransactionsHistory( params )
                .subscribe( data => {
                    $log.info( 'Received: ', data );
                    if ( data.message && data.messageType == 'ERROR' ) {
                        this.tipSharedService.messageDialogBoxAngularService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.originalGridData = data.snTransHist; //TODO
                        this.loadMapSource();
                        this.clearDomainSelectedRow();
                    }
                });
        } else {
            this.domain.originalGridData = [];
            this.loadMapSource();
            this.clearDomainSelectedRow();
        }
    }

    loadMapSource() {
        // this.mapSource = new DevExpress.data.DataSource( {
        //     "store":    this.domain.originalGridData.slice(),
        //     "paginate": false
        // } );
        // this.domain.transDataGridResults = this.mapSource.store()._array.slice();
        // this.firstLoad = true;
        // this.sortOptions = null;
        // this.filter = null;
    }

    clearDomainSelectedRow() {
        this.domain.currentRecordIndex = 0;
        this.domain.currentSelectedRecord = {};
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<TraceElemTransactionsQueryResponseObj, TraceableElementTransactionsDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.traceableElementTransactionsListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
