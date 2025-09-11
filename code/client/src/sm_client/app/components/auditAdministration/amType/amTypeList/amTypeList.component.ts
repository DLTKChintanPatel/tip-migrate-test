'use strict';
import * as lodash from 'lodash';
import { AmTypeService } from './../amType.service';
import { TipSharedService } from './../../../../sharedTools/tipSharedService.service';
import { AmTypeDomain } from './../amType.domain';
import { AmTypeListService } from './amTypeList.service';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { AmTypeCommonController } from './../amTypeCommon.controller';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import DataSource from 'devextreme/data/data_source';
import { AmType } from 'src/sm_client/app/common/dataservice/domain/amType.model';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { DownloadModuleTypeSettingsComponent } from '../../../downloadModuleTypeSettings/downloadModuleTypeSettings.component';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';

@Component({
	selector: 'am-type-list',
	templateUrl: './amTypeList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        DownloadModuleTypeSettingsComponent
    ]
})

export class AmTypeListComponent extends AmTypeCommonController implements OnInit, OnDestroy, AfterViewInit {
    amTypeListGridHelper: GridHelper;
    gridListConfig: TipGridConfig<AmType>; 
    amTypeListGridContainer: string;
    amTypeListGenericName: string;
    amTypeHistoryGridContainer: string;
    amTypeHistoryGenericName: string;
    amTypeRowData: AmType;
    @ViewChild(GridComponent) amTypeListGrid: GridComponent;
    @ViewChild(DownloadModuleTypeSettingsComponent) downloadModuleTypeSettingsComponent: DownloadModuleTypeSettingsComponent;

    constructor(private amTypeListService: AmTypeListService, public domain: AmTypeDomain, public tipSharedService: TipSharedService, public amTypeService: AmTypeService, public navigationService: NavigationService, public router: Router) {
        super("amTypeList", domain, tipSharedService, amTypeService, navigationService, router);
        
        this.domain.amTypeGridData = [];
        this.amTypeListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.AM_TYPE_LIST_GRID_CONTAINER;
        this.amTypeListGenericName = GRID_CONTAINERS_GENERIC_NAMES.AM_TYPE_LIST_GRID_GENERIC_NAME;
        this.amTypeHistoryGridContainer = GRID_CONTAINERS_GENERIC_NAMES.AM_TYPE_HISTORY_GRID_CONTAINER;
        this.amTypeHistoryGenericName = GRID_CONTAINERS_GENERIC_NAMES.AM_TYPE_HISTORY_GRID_GENERIC_NAME;

        this.domain.mapSource = new DataSource({
            "store":    this.domain.amTypeGridData,
            "paginate": false
        });
        this.domain.createMapSource();
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "AM_TYPE_RECORD_CHANGED", () => {
            this.changeSelectedRow();
        });
        this.subscribeToEventQueueService(this.domain, "AM_SHOW_HISTORY_CHANGED", () => {
            this.loadData();
            this.domain.mapSource = new DataSource({
                "store":    this.domain.amTypeGridData,
                "paginate": false
            });
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.amTypeListGridHelper = new GridHelper(this.angularDataService, this.amTypeListGridContainer, this.amTypeListGenericName, this.amTypeListGrid.getGridInstance());
        this.gridListConfig = this.getAmTypeListCurrentGridConfig();

        this.loadAuditTypeListGridData().then(() => {
            this.loadData();
            this.domain.mapSource = new DataSource({
                "store":    this.domain.amTypeGridData,
                "paginate": false
            });
        });
    }

    loadData() {
        this.gridListConfig = this.getAmTypeListCurrentGridConfig();
    }

    getAmTypeListCurrentGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.amTypeListGridContainer);
        gridConfig.columns = this.amTypeListService.getAmTypeListCurrentGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.keyExpr = [ 'auditTypeCode', 'typeRev' ];
        gridConfig.focusedRowEnabled = true;
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = this.amTypeListGrid.getGridInstance();

            if (this.domain.amTypeGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                // TODO: Fix hlog usage - $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                let lastSelectedRow = this.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes([0]);
                    this.amTypeRowData = e.component.getSelectedRowsData()[0];
                    if (this.amTypeRowData) {
                        this.domain.currentSelectedRecord = this.amTypeRowData;
                        
                        // ANGULAR 20 FIX: Ensure amTypeExt is initialized with required properties
                        if (!this.domain.currentSelectedRecord.amTypeExt) {
                            this.domain.currentSelectedRecord.amTypeExt = {};
                        }
                        if (!this.domain.currentSelectedRecord.amTypeExt.hasOwnProperty('useAmTypePassFailCodeRel')) {
                            this.domain.currentSelectedRecord.amTypeExt.useAmTypePassFailCodeRel = 'F';
                        }
                        if (!this.domain.currentSelectedRecord.amTypeExt.hasOwnProperty('notiTempltAssigned')) {
                            this.domain.currentSelectedRecord.amTypeExt.notiTempltAssigned = '';
                        }
                        
                        this.domain.currentSelectedRecordOriginalData = lodash.cloneDeep(this.domain.currentSelectedRecord);
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                this.domain.mapSource.filter(filter ? filter : null);
                this.domain.mapSource.sort(sortOptions ? sortOptions : null);

                this.domain.amTypeGridResults = (this.domain.mapSource.store() as any)._array.slice();

                if (filter || sortOptions) {
                    this.domain.mapSource.load()
                        .then((items) => {
                            // TODO: Fix hlog usage - $log.info('My filtered datasource', items);
                            this.domain.amTypeGridResults = items;
                            let newCurrentRecordIndex = items.indexOf(this.domain.currentSelectedRecord);
                            if (newCurrentRecordIndex === -1 ) {
                                if (!listNullOrEmpty(this.domain.amTypeGridResults)) {
                                    this.domain.currentRecordIndex = 0;
                                    this.setRecord(this.domain.amTypeGridResults[this.domain.currentRecordIndex]);
                                    this.changeSelectedRow();
                                } else {
                                    this.domain.currentRecordIndex = -1;
                                    this.domain.currentSelectedRecord = {};
                                }
                            } 
                        });
                }
            }
        };
        gridConfig.stateStoring = this.amTypeListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.amTypeListGridHelper.getToolBarConfig(gridConfig.columns);

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.router.navigate([this.convertStateToRoute('app.amtype.amtypeactivation')])
                } else {
                    this.domain.currentRecordIndex = this.domain.amTypeGridResults.indexOf(e.data);
                    this.setRecord(e.data);
                    this.domain.currentSelectedRecordOriginalData = lodash.cloneDeep(this.domain.currentSelectedRecord);
                }
            }
        };

        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = this.amTypeListGrid.getGridInstance();

        let key = [ this.domain.currentSelectedRecord.auditTypeCode, this.domain.currentSelectedRecord.typeRev ];
        dataGrid.selectRows([ key ], false);
        dataGrid.option("focusedRowIndex", this.domain.currentRecordIndex);
    }

    openDownloadModuleTypeSettingsModal(selectedModuleType: string, businessUnit: string): void {
        this.downloadModuleTypeSettingsComponent.showDownloadModuleTypeSettingsModal('AM', businessUnit, selectedModuleType);
    }
}
