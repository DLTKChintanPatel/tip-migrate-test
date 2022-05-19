// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';
// import CountryCodeController from '../countryCode.controller';
import DataSource from 'devextreme/data/data_source';

// import template from './countryCodeList.html';
import { Component, OnDestroy, OnInit, Inject, ViewChild } from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import { dataServiceProvider, 
    messageDialogBoxServiceProvider,
} from '../../../../common/ajs-upgraded-providers';
import { CountryCodeListService } from './countryCodeList.svc';
import {CountryCodeDomain} from '../countryCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import GridComponent from '../../../tipBasicComponents/grid/grid.component';
import {Column, GridConfig, gridDoubleClick} from '../../../tipBasicComponents/grid/grid.component'
import {UIRouter} from '@uirouter/angular';
import { objectIsEmpty } from '../../../../utils/objectUtils';
import { CountryCodeCommonController } from '../countryCodeCommon.controller';

import {EventQueueService} from '../../../../appEvent/event.queue.service';
import {AppEventType} from '../../../../appEvent/event.type';

@Component({
	selector: 'countrycodelist',
	templateUrl: './countryCodeList.html',
    providers:  [ 
        dataServiceProvider,
        messageDialogBoxServiceProvider,
        CountryCodeListService
    ]
  })


export class CountryCodeList extends CountryCodeCommonController implements OnInit, OnDestroy {
    countryCodeListService: CountryCodeListService;
    countryCodeGridContainer: string;
    countryCodeGridGenericName: string;
    countryCodeGridData: any[];
    mapSource: DataSource;
    domain: CountryCodeDomain;
    countryCodeGridConfig: GridConfig;
    dataService: DataService;
    uiRouter: UIRouter;
    countryCodeRowData: any;
    vari: any[];
    @ViewChild(GridComponent) dataGrid: GridComponent;
    eventQueue: EventQueueService;

    constructor(countryCodeListService: CountryCodeListService, dataService: DataService, 
        countryCodeDomain: CountryCodeDomain, messageDialogBoxService: MessageDialogBoxService, 
        uiRouter : UIRouter, @Inject('$rootScope') rootScope: any, eventQueue: EventQueueService) {
        super("countryCodeList", dataService, uiRouter, countryCodeDomain, rootScope);
        
        this.countryCodeListService = countryCodeListService;

        // this.countryCodeGridContainer = this.enums.COUNTRY_CODE_GRID_CONTAINER;
        // this.countryCodeGridGenericName = this.enums.COUNTRY_CODE_GRID_GENERIC_NAME;

        this.countryCodeGridContainer = "loginIdCountryCodeListGridContainer";
        this.countryCodeGridGenericName = "loginIdCountryCodeList";
        this.domain = countryCodeDomain;
        this.countryCodeGridData = [];
        this.uiRouter = uiRouter;
        this.dataService = dataService;
        this.eventQueue = eventQueue;
        
        // $scope.$on('COUNTRY_CODE_RECORD_CHANGED', function (event, arg) {
        //     self.loadData();
        //     self.changeSelectedRow();
        // });
        // $scope.$on('DELETE_DATA', function (event, arg) {
        //     self.changeSelectedRow();
        // });

        // $scope.$on( 'LANGUAGE_READY', function () {
        //     self.vari = self.dataService.returnLanguage();
        // } );
        this.vari = this.dataService.languageObject;
        this.mapSource = new DataSource({
            "store":    this.domain.originalGridData.slice(),
            "paginate": false
        });
        this.loadData();
    }

    ngOnInit(): void {
        super.onInit();
        this.eventQueue.on(AppEventType.COUNTRY_CODE_RECORD_CHANGED).subscribe(event => {
            this.loadData();
            this.changeSelectedRow(null); 
        });
    }

    ngAfterViewInit() {
        this.domain.dataGrid = this.dataGrid;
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

    changeSelectedRow(samp) {
        // TODO: need to find how can we fetch dataGrid instance
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getListGridConfig() {
        let gridConfig = new GridComponent().getGridDefaultConfig();
        gridConfig.columns = this.getListGridColumns(this.vari[0]);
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
            //  this.log.info('onContentReady');
            superOnContentReady(e);

            if (this.domain.originalGridData.length > 0) {
                let filter = e.component.getCombinedFilter();
                // this.log.info('filter', filter);
                let sortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;

                let lastSelectedRow = this.domain.currentSelectedRecord;
                let keys = e.component.getSelectedRowKeys();
                if (keys.length == 0 && (objectIsEmpty(lastSelectedRow))) {
                    e.component.selectRowsByIndexes(0);
                    this.countryCodeRowData = e.component.getSelectedRowsData()[0];
                    if (this.countryCodeRowData) {
                        this.domain.currentSelectedRecord = this.countryCodeRowData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow(e.component);
                }

                this.mapSource.filter(filter ? filter : null);
                this.mapSource.sort(sortOptions ? sortOptions : null);

                this.domain.currentCountryCodeGridResults = (this.mapSource.store() as any)._array;

                if (filter || sortOptions) {
                    this.mapSource.load()
                        .then( (items) => {
                            // this.log.info('My filtered datasource', items);
                            this.domain.currentCountryCodeGridResults = items;
                            if (!this.domain.firstLoad) {
                                const newCurrentRecordIndex = items.indexOf(this.domain.currentSelectedRecord);
                                if (newCurrentRecordIndex === -1) {
                                    this.domain.currentRecordIndex = 0;

                                    // will use when parent is converted and used
                                    // this.setRecord(this.domain.currentCountryCodeGridResults[this.domain.currentRecordIndex]); 

                                    this.domain.currentSelectedRecord = this.domain.currentCountryCodeGridResults[this.domain.currentRecordIndex];
                                    this.changeSelectedRow(e.component);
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

        // gridConfig.stateStoring = initGridStateStoring(this, this.countryCodeGridContainer, this.countryCodeGridGenericName);
        // gridConfig.onToolbarPreparing = (e) => {
        //     getToolBarConfig(e, this, this.countryCodeGridContainer, this.countryCodeGridGenericName, this.gridConfigList, this.vari[0]);
        // };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    // this.clearDomainFlags();
                    this.uiRouter.stateService.go("app.codemaintenance.countrycode.countrycodeformview");
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                    this.changeSelectedRow(e.component);
                }
            }
        };

        return gridConfig;
    }

    getListGridColumns(lang: any) {
        let columns : Array<Column> = [
            {
                alignment: 'center',
                dataField: 'countryCode',
                caption: lang.COUNTY_CODE,
                dataType: 'string'
            },
            {
                alignment: 'center',
                dataField: 'countryName',
                caption: lang.COUNTRY_NAME,
                dataType: 'string'
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.REVISED_BY,
                dataType: 'string'
            },
            {
                alignment: 'center',
                dataField: 'dateModifiedValue',
                caption: lang.DATE_REVISED,
                dataType : 'date'
            }
        ]
        return columns;
    }
}

export default CountryCodeList;
