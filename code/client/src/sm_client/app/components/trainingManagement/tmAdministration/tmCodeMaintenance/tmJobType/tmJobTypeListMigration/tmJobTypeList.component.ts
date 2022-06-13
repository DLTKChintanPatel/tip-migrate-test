// LINT_TAG F263C15C51EE38DB431095E584AE77633354EEAA3E4E523EB1DD735969E3DAEF
'use strict';


import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import DataService from '../../../../../../common/dataservice/dataService';
import { TmJobTypeDomain } from '../tmJobType.domain';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import {  GridComponent } from '../../../../../tipBasicComponents/grid/grid.component';
import {gridDoubleClick} from '../../../../../tipBasicComponents/grid/grid.component'
import {UIRouter} from '@uirouter/angular';


import {GRID_CONTAINERS_GENERIC_NAMES} from '../../../../../../components/common/enums-angular';
import $log from 'hlog';
import { TipGridColumn, TipGridConfig } from '../../../../../tipBasicComponents/grid/grid.types';
import { GridHelper } from '../../../../../tipBasicComponents/grid/gridHelper.util';

import { TmJobTypeCommonController } from '../tmJobTypeCommon.controller';
import { TmJobTypeListService } from './tmJobTypeList.sevice';
import { TipGridDataSource } from '../../../../../tipBasicComponents/grid/gridDataSource.util';
import lodash from 'lodash';

@Component({
	selector: 'tm-job-type-list',
	templateUrl: './tmJobTypeList.html'
  })
  export class TmJobTypeList extends TmJobTypeCommonController implements OnInit, OnDestroy {
    tmJobTypeListService: TmJobTypeListService;
    tmJobTypeListGridContainer: string;
    tmJobTypeListGenericName: string;
    originalGridData: any[];
    originalGridDataSource: TipGridDataSource<any>;
    domain: TmJobTypeDomain;
    tmJobTypeListGridConfig: TipGridConfig<any>;
    tmJobTypeGridHelper: GridHelper;
    dataService: DataService;
    uiRouter: UIRouter;
    vari: any[];
    @ViewChild(GridComponent) dataGrid: GridComponent;
    constructor(tmJobTypeListService: TmJobTypeListService, dataService: DataService,
        tmJobTypeDomain: TmJobTypeDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, @Inject('$rootScope') rootScope: any) {
            super("tmJobTypeList", tmJobTypeListService,dataService, messageDialogBoxService,uiRouter, tmJobTypeDomain, rootScope);
            this.tmJobTypeListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.MD_CATEGORY_CODE_LIST_GRID_CONTAINER;
            this.tmJobTypeListGenericName = GRID_CONTAINERS_GENERIC_NAMES.MD_CATEGORY_CODE_LIST_GRID_GENERIC_NAME;
            this.tmJobTypeListService = tmJobTypeListService;
            this.originalGridData = [];
            this.domain = tmJobTypeDomain;
            this.uiRouter = uiRouter;
            this.dataService = dataService;
            this.vari = this.dataService.languageObject;

    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngOnInit(): void {
        super.onInit();
        this.rootScope.$on('LANGUAGE_READY', () => {
            this.vari = this.dataService.returnLanguage();
            this.tmJobTypeListGridConfig = this.listGetGridConfig();
        });
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.changeSelectedRow();
        });
        this.subscribeToEventQueueService(this.domain, "DELETE_DATA", () => {
            this.changeSelectedRow();
        });
    }

    ngAfterViewInit() {
        this.domain.dataGrid = this.dataGrid;
        this.tmJobTypeGridHelper = new GridHelper(this.dataService, this.tmJobTypeListGridContainer, this.tmJobTypeListGenericName, this.dataGrid.getGridInstance());
        this.originalGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentGridResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentGridResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        )
        this.loadData();
    }

    loadData() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 0) {
            this.originalGridData = this.domain.originalGridData;
        } else {
            this.originalGridData = [];
            this.domain.originalGridData = [];
        }
        this.tmJobTypeListGridConfig = this.listGetGridConfig();
    }

    listGetGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.tmJobTypeListGridContainer,true); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns(this.vari[0]);
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            e.component.beginUpdate();
            superOnContentReady(e);
            this.originalGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true, // to enforce at least one record is selected in the grid
                changeRecordSelection: this.changeSelectedRow.bind(this) // the method which is called to select record programmatically
            });
            this.originalGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
		// execute other operations if needed
            e.component.endUpdate();
		// After all the update, store the state for persistence
            this.originalGridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain));
        };

        
        gridConfig.onSelectionChanged = (e) => {
            
        };

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navToFormViewTab();
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                    this.domain.deleteDisable = (lodash.get(this.domain, "currentSelectedRecord.businessUnit", "") != this.userData.businessUnit);
                }
            }
        };
        gridConfig.stateStoring = this.tmJobTypeGridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.tmJobTypeGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'jobCode',
                "caption":   lang["JOB_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'jobCodeDesc',
                "caption":   lang["DESCRIPTION"]
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"]
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang["REVISED_BY"]
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "caption":   lang["DATE_REVISED"]
            }
        ];
        return columns;
    }
    changeSelectedRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows(this.domain.currentSelectedRecord as any[], false);
        GridHelper.scrollToSelectedListRowStandard(dataGrid);
    }
}
