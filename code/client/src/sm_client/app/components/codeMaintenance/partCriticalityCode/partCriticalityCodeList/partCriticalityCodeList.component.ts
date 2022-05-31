// LINT_TAG D3A5D313831A8982D2753A5E6D4B4218A63F97711996C54C8E687437CE041D8E
'use strict';
import $log from 'hlog';

import { PartCriticalityCodeCommonController } from '../partCriticalityCodeCommon.controller';
import { AfterViewInit, Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { UIRouter } from '@uirouter/angular';
import { PartCriticalityCodeListService } from './partCriticalityCodeList.service';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import DataService from '../../../../common/dataservice/dataService';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { PartCriticalityCodeDomain } from '../partCriticalityCode.domain';
import DataSource from 'devextreme/data/data_source';
import { GridComponent, gridDoubleClick } from '../../../tipBasicComponents/grid/grid.component';
import { TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';

@Component({
    selector: 'part-criticality-code-list',
    templateUrl: './partCriticalityCodeList.html',
})

export class PartCriticalityCodeList extends PartCriticalityCodeCommonController implements OnInit, OnDestroy, AfterViewInit {
    partCriticalityCodeListService: PartCriticalityCodeListService;
    dataService: DataService;
    domain: PartCriticalityCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[]

    mapSource: DataSource;
    partCriticalityCodeRowData: any;
    partCriticalityCodeGridData: any[];
    partCriticalityCodeGridConfig: TipGridConfig<any>;
    partCriticalityCodeGridContainer: string;
    partCriticalityCodeGridGenericName: string;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    partCriticalityGridHelper: GridHelper;

    constructor(partCriticalityCodeListService: PartCriticalityCodeListService, dataService: DataService, 
        partCriticalityCodeDomain: PartCriticalityCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, @Inject('$rootScope') rootScope: any) {
        super("partCriticalityCodeList", dataService, uiRouter, partCriticalityCodeDomain, rootScope);
        
        this.partCriticalityCodeListService = partCriticalityCodeListService;
        this.dataService = dataService;
        this.domain = partCriticalityCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;

        this.partCriticalityCodeGridContainer = GRID_CONTAINERS_GENERIC_NAMES.PART_CRITICALITY_CODE_GRID_CONTAINER;
        this.partCriticalityCodeGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.PART_CRITICALITY_CODE_GRID_GENERIC_NAME;
        
        this.mapSource = new DataSource({
            "store": this.domain.originalGridData.slice(),
            "paginate": false,
        })
    }

    ngOnInit(): void {
        super.onInit();
        
        this.subscribeToEventQueueService(this.domain, 'PART_CRITICALITY_CODE_RECORD_CHANGED', () => {
            this.changeSelectedRow();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.domain.dataGrid = this.dataGrid;
        this.partCriticalityGridHelper = new GridHelper(this.dataService, this.partCriticalityCodeGridContainer, this.partCriticalityCodeGridGenericName, this.dataGrid.getGridInstance());
        this.loadData();
    }

    loadData() {
        if (this.domain.originalGridData) {
            this.partCriticalityCodeGridData = this.domain.originalGridData;
        } else {
            this.partCriticalityCodeGridData = [];
        }
        this.partCriticalityCodeGridConfig = this.getListGridConfig();
    }

    changeSelectedRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getListGridConfig() {
        let gridConfig = new GridComponent().getGridDefaultConfig(this.partCriticalityCodeGridContainer);
        gridConfig.columns = this.partCriticalityCodeListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true,
            "fileName": 'DataFile',
            "allowExportSelectedData": true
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
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);

            if (this.domain.originalGridData.length > 0) {
                let filter = e.component.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = e.component.getDataSource().sort();

                let lastSelectedRow = this.domain.currentSelectedRecord;
                let keys = e.component.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || objectIsEmpty(lastSelectedRow))) {
                    e.component.selectRowsByIndexes([0]);
                    this.partCriticalityCodeRowData = e.component.getSelectedRowsData()[0];
                    if (this.partCriticalityCodeRowData) {
                        this.domain.currentSelectedRecord = this.partCriticalityCodeRowData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                this.mapSource.filter(filter ? filter : null);
                this.mapSource.sort(sortOptions ? sortOptions : null);

                this.domain.originalGridDataResults = (this.mapSource.store() as any)._array;

                if (filter || sortOptions) {
                    this.mapSource.load()
                        .then(function (items) {
                            $log.info('My filtered datasource', items);
                            this.domain.originalGridDataResults = items;
                            if (!this.domain.firstLoad) {
                                this.domain.currentRecordIndex = 0;
                                this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
                                this.changeSelectedRow();
                            } else {
                                this.domain.firstLoad = false;
                            }
                        });
                }
            }
            this.setAccess(); 
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.uiRouter.stateService.go('app.codemaintenance.partcriticalitycode.partcriticalitycodeformview');
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.setAccess(); 
                    this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                    this.changeSelectedRow();
                }
            }
        };

        gridConfig.stateStoring = this.partCriticalityGridHelper.initGridStateStoring()
        gridConfig.toolbar = this.partCriticalityGridHelper.getToolBarConfig(gridConfig.columns)

        return gridConfig;
    }
}
