'use strict';
import * as lodash from 'lodash';
import { Router } from '@angular/router';
import DataSource from 'devextreme/data/data_source';
import { TCMWORelationsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tCMWORelationsRequestDTO.model';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { TcmWorkOrderRelationService } from './../tcmWorkOrderRelation.service';
import { TipSharedService } from './../../../../sharedTools/tipSharedService.service';
import { TcmWorkOrderRelationListService } from './tcmWorkOrderRelationList.service';
import { TcmWorkOrderRelationDomain } from './../tcmWorkOrderRelation.domain';
import { TcmWorkOrderRelationCommonController } from './../tcmWorkOrderRelationCommon.controller';
import { TCMWORelationDTO } from 'src/sm_client/app/common/dataservice/dto/tCMWORelationDTO.model';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { dateToFrmtDateDetailed } from 'src/sm_client/app/utils/dateUtils';

@Component({
    selector: 'tcm-work-order-relation-list',
    templateUrl: './tcmWorkOrderRelationList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ],     
})

export class TcmWorkOrderRelationListComponent extends TcmWorkOrderRelationCommonController implements OnInit, OnDestroy, AfterViewInit {
    tcmWorkOrderRelationListGridHelper: GridHelper;
    tcmWorkOrderGridData: TCMWORelationDTO[]; 
    firstLoad: boolean;
    gridListContainer: string;
    gridListGenericName: string;
    gridListConfig: TipGridConfig<TCMWORelationDTO>;
    mapSource: DataSource;
    tcmWorkOrderRowData: TCMWORelationDTO;
    @ViewChild(GridComponent) tcmWorkOrderRelationListGrid: GridComponent;

    constructor(private tcmWorkOrderRelationListService: TcmWorkOrderRelationListService, public domain: TcmWorkOrderRelationDomain, 
        public tipSharedService: TipSharedService, public tcmWorkOrderRelationService: TcmWorkOrderRelationService, router: Router) {
        super("tcmWorkOrderRelationList", domain, tipSharedService, tcmWorkOrderRelationService, router);

        this.mapSource = null;
        this.tcmWorkOrderGridData = [];
        this.firstLoad = true;
        this.domain.mode = this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_BROWSE;
        this.gridListContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.WORK_ORDER_RELATION_GRID_CONTAINER;
        this.gridListGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.WORK_ORDER_RELATION_GRID_GENERIC_NAME;

        // CLEAR UNSAVED CHANGES ON PAGE CHANGE
        this.domain.currentInputField = {
            "parentWorkOrder": "",
            "childWorkOrder":  ""
        };
        this.domain.currentBuffer = [];
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "TCM_WORK_ORDER_RECORD_CHANGED", () => {
            this.reLoadData();
            this.changeSelectedRow();
        });
        this.subscribeToEventQueueService(this.domain, "NEW_QUERY", () => {
            this.loadData();
        });

        this.reLoadData();
        if (this.domain.currentInputField.parentWorkOrder && this.domain.currentInputField.parentWorkOrder != "") {
            this.loadData();
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.tcmWorkOrderRelationListGridHelper = new GridHelper(this.angularDataService, this.gridListContainer, this.gridListGenericName, this.tcmWorkOrderRelationListGrid.getGridInstance());
        this.gridListConfig = this.listGetGridConfig();
    }

    changeSelectedRow() {
        let dataGrid = this.tcmWorkOrderRelationListGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedRecord], false);
    }

    loadData() {
        let params: TCMWORelationsRequestDTO = {
            "rStatus":          'A',
            "businessUnit":     this.userData.businessUnit,
            "parentIdentifier": this.domain.currentInputField.parentWorkOrder
        };
        this.tcmWorkOrderRelationListService.getTcmWorkOrderRelationList(params)
            .subscribe(data => {
                if (data.message === null) {
                    if (data.tcmWoRelationList != null) {
                        for (let tcmWoRelation of data.tcmWoRelationList) {
                            tcmWoRelation.dateScheduled = dateToFrmtDateDetailed(tcmWoRelation.dateScheduled);
                            tcmWoRelation.dateReleased = dateToFrmtDateDetailed(tcmWoRelation.dateReleased);
                            tcmWoRelation.revisedAt = dateToFrmtDateDetailed(tcmWoRelation.revisedAt);
                        }
                        this.domain.originalGridData = data.tcmWoRelationList;
                    } else {
                        this.domain.originalGridData = [];
                    }
                    // check if there is any data in buffer
                    // if there is then add to originalGridData
                    if (this.domain.currentBuffer.length > 0) {
                        let newRecords = this.domain.currentBuffer.filter((item) => {
                            return item.meta.intent === 'C';
                        });
                        this.domain.originalGridData = this.domain.originalGridData.concat(newRecords);
                    }
                    this.tcmWorkOrderGridData = this.domain.originalGridData;
                    if(this.domain.originalGridData.length == 0){
                        this.domain.currentSelectedRecord = {};
                    }
                } else {
                    let warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                this.reLoadData();
            });
    }

    reLoadData() {
        this.tcmWorkOrderGridData = this.domain.originalGridData;
        this.mapSource = new DataSource({
            "store":    this.domain.originalGridData,
            "paginate": false
        });
        if (this.domain.mode == this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_BROWSE) {
            this.domain.setBrowseModeButtonState();
        }
    }

    listGetGridConfig() {
        //Load default config from Grid Component
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer);
        gridConfig.columns = this.tcmWorkOrderRelationListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 500;

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = this.tcmWorkOrderRelationListGrid.getGridInstance();

            if (this.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = this.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes([0]);
                    this.tcmWorkOrderRowData = e.component.getSelectedRowsData()[0];
                    if (this.tcmWorkOrderRowData) {
                        this.domain.currentSelectedRecord = this.tcmWorkOrderRowData;
                        this.updateInputField();
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                if (!this.mapSource) {
                    this.mapSource = new DataSource({
                        "store":    this.domain.originalGridData,
                        "paginate": false
                    });
                }
                this.mapSource.filter(filter ? filter : null);
                this.mapSource.sort(sortOptions ? sortOptions : null);

                this.domain.currentTcmWorkOrderGridResults = (this.mapSource.store() as any)._array.slice();

                if (filter || sortOptions) {
                    this.mapSource.load()
                        .then((items) => {
                            this.domain.currentTcmWorkOrderGridResults = items;
                        });
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            if (this.domain.mode == this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_NEW || this.domain.mode == this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_EDIT) {
                e.component.selectRows([this.domain.currentSelectedRecord], false);
            }
        };

        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (this.domain.mode == this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_NEW || this.domain.mode == this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_EDIT) {
                    return;
                }
                this.domain.currentSelectedRecord = e.data;
                this.domain.currentRecordIndex = this.domain.currentTcmWorkOrderGridResults.indexOf(e.data);

                // update input field here because onSelectionChanged is fired before onRowClick.
                this.updateInputField();
                // selection change. So, update browse mode button state
                if (this.domain.mode == this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_BROWSE) {
                    this.domain.setBrowseModeButtonState();
                }

                if (gridDoubleClick(e)) {
                    // TODO: Fix hlog usage - $log.info(e);
                }
            }
        };

        gridConfig.onRowInserted = (e) => {
            let newRowData = e.data;
            // TODO: Fix hlog usage - $log.info(newRowData);
        };
        gridConfig.onRowUpdated = (e) => {
            // TODO: Fix hlog usage - $log.info("Row Updated", e);
        };
        gridConfig.onRowRemoved = (e) => {
            // TODO: Fix hlog usage - $log.info("Row Deleted", e);
        };
        gridConfig.onInitNewRow = (e) => {
            // TODO: Fix hlog usage - $log.info('New row initiated');
        };

        gridConfig.stateStoring = this.tcmWorkOrderRelationListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.tcmWorkOrderRelationListGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }
}

