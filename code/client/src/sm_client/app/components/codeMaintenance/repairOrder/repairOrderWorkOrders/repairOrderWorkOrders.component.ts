'use strict';
import { RepairOrderCommonController } from '../repairOrderCommon.controller';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RepairOrderWorkOrdersService } from './repairOrderWorkOrders.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { RepairOrderDomain } from '../repairOrder.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { WorkOrderRepairNumListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/workOrderRepairNumListRequestDTO.model';
import { GRepairOrders } from 'src/sm_client/app/common/dataservice/domain/gRepairOrders.model';
import { GWorkOrders } from 'src/sm_client/app/common/dataservice/domain/gWorkOrders.model';

@Component({
	selector: 'repair-order-work-orders',
	templateUrl: './repairOrderWorkOrders.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ]
})
export class RepairOrderWorkOrders extends RepairOrderCommonController implements OnInit, OnDestroy {
    repairOrderWorkOrdersService: RepairOrderWorkOrdersService;
    domain: RepairOrderDomain;
    messageDialogBoxService: MessageDialogBoxService;
    repairOrderWorkOrdersListGridContainer: string;
    repairOrderWorkOrdersListGridGenericName: string;
    repairOrderWorkOrdersListData: GWorkOrders[];
    clickOkAction: any;
    gridCanEdit: boolean;
    @ViewChild('repairOrderWorkOrder') dataGrid: GridComponent;
    repairOrderWorkOrdersListGridConfig: TipGridConfig<any>;
    repairOrderWorkOrdersGridHelper: GridHelper;

    constructor(repairOrderWorkOrdersService: RepairOrderWorkOrdersService, repairOrderDomain: RepairOrderDomain, tipSharedService: TipSharedService, protected router: Router) {
        super("repairOrderWorkOrders", repairOrderDomain, tipSharedService, router);
        
        this.repairOrderWorkOrdersService = repairOrderWorkOrdersService;
        this.domain = repairOrderDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.repairOrderWorkOrdersListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.REPAIR_ORDER_WORK_ORDERS_LIST_GRID_CONTAINER;
        this.repairOrderWorkOrdersListGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.REPAIR_ORDER_WORK_ORDERS_LIST_GENERIC_NAME;
        this.repairOrderWorkOrdersListData = [];
        if (this.domain.originalWorkOrdersGridData) {
            this.repairOrderWorkOrdersListData = this.domain.originalWorkOrdersGridData;
        }
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain as any, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.changeRecordTo(this.domain.getCurrentSelectedRecord());
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.repairOrderWorkOrdersGridHelper = new GridHelper(this.angularDataService, this.repairOrderWorkOrdersListGridContainer, 
            this.repairOrderWorkOrdersListGridGenericName, this.dataGrid.getGridInstance());
        this.loadData();
    }

    changeRecordTo(record: GRepairOrders) {
        this.loadRepairOrderWorkOrdersList(record);
    }

    loadData () {
        this.repairOrderWorkOrdersListGridConfig = this.getRepairOrderWorkOrdersGridConfig();
        this.loadRepairOrderWorkOrdersList(this.domain.currentSelectedRecord);
    }

    getRepairOrderWorkOrdersGridConfig () {
        let gridConfig = GridComponent.getGridDefaultConfig(this.repairOrderWorkOrdersListGridContainer);
        gridConfig.columns = this.repairOrderWorkOrdersService.getRepairOrderWorkOrdersGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": false
        };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'standard',
            "showScrollbar": 'always',
            "useNative": false,
            "scrollByContent": true,
            "scrollByThumb": true
        };

        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady' );
            superOnContentReady( e );
            let selectedRows = e.component.getSelectedRowsData();
            if (selectedRows && selectedRows.length > 0) {
                e.component.selectRows(selectedRows[0], false);
            } else {
                e.component.selectRowsByIndexes([0]);
            }
        };

        gridConfig.onCellClick = (e) => {
			if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.domain.setCurrentSelectedWorkOrderRecord(e.row.data);
                e.component.selectRowsByIndexes([e.rowIndex]);
            }
		};

        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
            let key = e.selectedRowKeys.length > 0 ? e.selectedRowKeys[0] : null;
            if (!this.domain.recordEdited && key) {
                this.domain.setCurrentSelectedWorkOrderRecord(key);
            }
        };
        
        gridConfig.stateStoring = this.repairOrderWorkOrdersGridHelper.initGridStateStoring(this.domain.getWorkOrderGridState());
        gridConfig.toolbar = this.repairOrderWorkOrdersGridHelper.getToolBarConfig(gridConfig.columns)
        return gridConfig;
    }

    loadRepairOrderWorkOrdersList (record: GRepairOrders) {
        if (record.repairNumber) {
            let params: WorkOrderRepairNumListRequestDTO = {
                "repairNumber": record.repairNumber,
                "businessUnit": this.userData.businessUnit
            };
            this.repairOrderWorkOrdersService.getWorkOrderRepairNumList(params).subscribe(data => {
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalWorkOrdersGridData = data.workOrderList ? data.workOrderList : [];
                    this.repairOrderWorkOrdersListData = this.domain.originalWorkOrdersGridData;
                    this.domain.currentSelectedWorkOrderRecord = this.domain.originalWorkOrdersGridData.length > 0 ? data.workOrderList[0] : {};
                    this.domain.currentWorkOrderRecordIndex = 0;
                }
            });
        } else {
            this.domain.originalWorkOrdersGridData = [];
            this.domain.currentSelectedWorkOrderRecord = {};
            this.domain.currentWorkOrderRecordIndex = 0;
        }
    }
  
}
