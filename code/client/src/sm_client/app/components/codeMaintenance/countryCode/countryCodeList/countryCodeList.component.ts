// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';
import DataSource from 'devextreme/data/data_source';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import { CountryCodeListService } from './countryCodeList.service';
import {CountryCodeDomain} from '../countryCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import {gridDoubleClick} from '../../../tipBasicComponents/grid/grid.component'
import {UIRouter} from '@uirouter/angular';
import { objectIsEmpty } from '../../../../utils/objectUtils';
import { CountryCodeCommonController } from '../countryCodeCommon.controller';

import {GRID_CONTAINERS_GENERIC_NAMES} from '../../../../components/common/enums-angular';
import $log from 'hlog';
import { TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';

@Component({
	selector: 'country-code-list',
	templateUrl: './countryCodeList.html'
  })
export class CountryCodeList extends CountryCodeCommonController implements OnInit, OnDestroy, AfterViewInit {
    countryCodeListService: CountryCodeListService;
    countryCodeGridContainer: string;
    countryCodeGridGenericName: string;
    countryCodeGridData: any[];
    mapSource: DataSource;
    domain: CountryCodeDomain;
    countryCodeGridConfig: TipGridConfig<any>;
    countryCodeGridHelper: GridHelper;
    dataService: DataService;
    uiRouter: UIRouter;
    countryCodeRowData: any;
    vari: any[];
    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor(countryCodeListService: CountryCodeListService, dataService: DataService,
        countryCodeDomain: CountryCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, @Inject('$rootScope') rootScope: any) {
        super("countryCodeList", dataService, uiRouter, countryCodeDomain, rootScope);

        this.countryCodeListService = countryCodeListService;

        this.countryCodeGridContainer = GRID_CONTAINERS_GENERIC_NAMES.COUNTRY_CODE_GRID_CONTAINER;
        this.countryCodeGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.COUNTRY_CODE_GRID_GENERIC_NAME;

        this.domain = countryCodeDomain;
        this.countryCodeGridData = [];
        this.uiRouter = uiRouter;
        this.dataService = dataService;

        this.vari = this.dataService.languageObject;
        this.mapSource = new DataSource({
            "store":    this.domain.originalGridData.slice(),
            "paginate": false
        });
    }
    
    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "COUNTRY_CODE_RECORD_CHANGED", () => {
            this.changeSelectedRow();
        });
    }
    
    ngAfterViewInit() {
        this.domain.dataGrid = this.dataGrid;
        this.countryCodeGridHelper = new GridHelper(this.dataService, this.countryCodeGridContainer, this.countryCodeGridGenericName, this.dataGrid.getGridInstance());
        this.loadData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadData() {
        if (this.domain.originalGridData) {
            this.countryCodeGridData = this.domain.originalGridData;
        } else {
            this.countryCodeGridData = [];
        }

        this.countryCodeGridConfig = this.getListGridConfig();
    }

    changeSelectedRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows(this.domain.currentSelectedRecord as any[], false);
    }

    getListGridConfig() {
        let gridConfig = new GridComponent().getGridDefaultConfig(this.countryCodeGridContainer);
        gridConfig.columns = this.countryCodeListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;

        gridConfig.export = {
            "enabled": true,
            "fileName": "DataFile",
            "allowExportSelectedData": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite',
            "showScrollbar":   "always",
            "useNative":       false,
            "scrollByContent": true,
            "scrollByThumb":   true
        };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
             $log.info('onContentReady');
            superOnContentReady(e);

            if (this.domain.originalGridData.length > 0) {
                let filter = e.component.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;

                let lastSelectedRow = this.domain.currentSelectedRecord;
                let keys = e.component.getSelectedRowKeys();
                if (keys.length == 0 && (objectIsEmpty(lastSelectedRow))) {
                    e.component.selectRowsByIndexes([0]);
                    this.countryCodeRowData = e.component.getSelectedRowsData()[0];
                    if (this.countryCodeRowData) {
                        this.domain.currentSelectedRecord = this.countryCodeRowData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                this.mapSource.filter(filter ? filter : null);
                this.mapSource.sort(sortOptions ? sortOptions : null);

                this.domain.currentCountryCodeGridResults = (this.mapSource.store() as any)._array;

                if (filter || sortOptions) {
                    this.mapSource.load()
                        .then( (items) => {
                            $log.info('My filtered datasource', items);
                            this.domain.currentCountryCodeGridResults = items;
                            if (!this.domain.firstLoad) {
                                const newCurrentRecordIndex = items.indexOf(this.domain.currentSelectedRecord);
                                if (newCurrentRecordIndex === -1) {
                                    this.domain.currentRecordIndex = 0;

                                    this.setRecord(this.domain.currentCountryCodeGridResults[this.domain.currentRecordIndex]);

                                    this.domain.currentSelectedRecord = this.domain.currentCountryCodeGridResults[this.domain.currentRecordIndex];
                                    this.changeSelectedRow();
                                } else {
                                    this.domain.currentRecordIndex = newCurrentRecordIndex;
                                }
                            } else {
                                this.domain.firstLoad = false;
                            }
                        });
                }
            }
        };

        gridConfig.stateStoring = this.countryCodeGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.countryCodeGridHelper.getToolBarConfig(gridConfig.columns);

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.clearDomainFlags();
                    this.uiRouter.stateService.go("app.codemaintenance.countrycode.countrycodeformview");
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                    this.changeSelectedRow();
                }
            }
        };

        return gridConfig;
    }

}
