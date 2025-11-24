import { Component, OnInit, OnDestroy, ViewChild, AfterViewInit } from "@angular/core";
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CleanUpEvents, StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';
import { SerialNumAssignmentsTransactionsService } from "./serialNumAssignmentsTransactions.service";
import { SerialNumAssignmentsDomain } from "../serialNumAssignments.domain";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import * as lodash from 'lodash';
import { SerialNumAssignmentsCommonController } from '../serialNumAssignmentsCommon.controller';
import { SerialNumAssignmentsService } from '../serialNumAssignments.service';
import { TraceElemTransactionsQueryResponseObj } from 'src/sm_client/app/common/dataservice/dto/traceElemTransactionsQueryResponseObj.model';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'serial-num-assignments-transactions',
    templateUrl: './serialNumAssignmentsTransactions.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        TipAttributeDirectivesModule
    ]
})
export class SerialNumAssignmentsTransactions extends SerialNumAssignmentsCommonController implements OnInit, OnDestroy, AfterViewInit {
    transGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    transGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    transGridData: TraceElemTransactionsQueryResponseObj[];
    transGridConfig: TipGridConfig<TraceElemTransactionsQueryResponseObj>;
    gridHelper: GridHelper;
    selectedGridRow: TraceElemTransactionsQueryResponseObj;
    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor(serialNumAssignmentsService: SerialNumAssignmentsService, private serialNumAssignmentsTransactionsService: SerialNumAssignmentsTransactionsService,
        serialNumAssignmentsDomain: SerialNumAssignmentsDomain, tipSharedService: TipSharedService, router: Router) {
        super("serialNumAssignmentsTransactions", serialNumAssignmentsService, serialNumAssignmentsDomain, tipSharedService, router);

    }
    
    ngOnInit(): void {
        super.onInit();
        this.userData = this.angularDataService.getUser().getUserData();
        this.transGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SERIAL_NUM_ASSIGNMENTS_TRANSACTIONS_LIST_GRID_CONTAINER;
        this.transGenericName = GRID_CONTAINERS_GENERIC_NAMES.SERIAL_NUM_ASSIGNMENTS_TRANSACTIONS_LIST_GENERIC_NAME;
        this.transGridData = [];
        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED_OR_SAVED_OR_CANCELED', () => {
            this.loadData();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(this.angularDataService, this.transGridContainer, this.transGenericName, this.dataGrid.getGridInstance());
        
        this.loadData();
    }

    activateList(): void {
        if (!this.transGridConfig) {
            this.transGridConfig = this.listGetGridConfig();
        }
        this.selectedGridRow = {};
    }

    listGetGridConfig(): TipGridConfig<TraceElemTransactionsQueryResponseObj> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.transGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.serialNumAssignmentsTransactionsService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "pageSize": 7
        };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            superOnContentReady(e);
            if (!this.selectedGridRow || Object.keys(this.selectedGridRow).length === 0) {
                e.component.selectRowsByIndexes([0]);
            } else {
                e.component.selectRows([this.selectedGridRow], false);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            if (e.selectedRowsData && e.selectedRowsData.length > 0) {
                this.selectedGridRow = e.selectedRowsData[0];
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.selectedGridRow = e.data;
                e.component.selectRows([e.data], false);
            }
        };
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    loadData(): void {
        if (this.domain.selectedListRow && this.domain.selectedListRow.serialnum && this.domain.selectedListRow.partNumber) {
            let params = {
                "serialNumber": this.domain.selectedListRow.serialnum,
                "businessUnit": this.domain.selectedListRow.businessUnit,
                "partNumber":   this.domain.selectedListRow.partNumber,
                "rStatus":      null
            };
            this.serialNumAssignmentsTransactionsService.getTraceElemTransactionsQueryResult(params).subscribe(data =>{
                if (data.message) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.transGridData = data.traceElementTransactionsList || [];
                    this.activateList();
                }
            });
        } else {
            this.transGridData = [];
            this.activateList();
        }
    }
}
