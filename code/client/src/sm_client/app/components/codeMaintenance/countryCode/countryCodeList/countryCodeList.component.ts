// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';
import CountryCodeController from '../countryCode.controller';
import DataSource from 'devextreme/data/data_source';

// import template from './countryCodeList.html';
import { Component, OnInit } from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import { dataServiceProvider, 
    messageDialogBoxServiceProvider,
} from '../../../../common/ajs-upgraded-providers';
import {
    countryCodeServiceProvider,
    countryCodeDomainProvider
} from '../ajs-country-code-upgraded-provider';
import { CountryCodeListService } from './countryCodeList.svc';
import CountryCodeService from '../countryCode.svc'
import CountryCodeDomain from '../countryCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import template from './countryCodeList.html'
import GridComponent from '../../../grid/gridAngular/grid.component';
import {Column, GridConfig, gridDoubleClick} from '../../../grid/gridAngular/grid.component'
import {UIRouter} from '@uirouter/angular';


@Component({
	selector: 'countrycodelist',
	template: template,
    providers:  [ 
        dataServiceProvider,
        messageDialogBoxServiceProvider,
        countryCodeServiceProvider,
        CountryCodeListService,
        countryCodeDomainProvider, 
    ]
  })


export class CountryCodeList implements OnInit {
    countryCodeListService: CountryCodeListService;
    countryCodeGridContainer: string;
    countryCodeGridGenericName: string;
    countryCodeGridData: any[];
    mapSource: DataSource;
    domain: CountryCodeDomain;
    countryCodeGridConfig: GridConfig;
    vari: any[];
    dataService: DataService;
    uiRouter: UIRouter;
    
    ngOnInit(): void {
        
    }
    constructor(dataService: DataService, countryCodeService: CountryCodeService, 
        countryCodeListService: CountryCodeListService, countryCodeDomain: CountryCodeDomain, 
        messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter) {
        // super("countryCodeList",countryCodeService, dataService, null, countryCodeDomain, null, null, null, null, messageDialogBoxService);
        // this.scope = $scope;
        // this.location = $location;
        // this.$state = $state;
        // this.parentScope = $scope.$parent.$parent.vm;
        
        // this.countryCodeListService = countryCodeListService;
        

        // this.countryCodeGridContainer = this.enums.COUNTRY_CODE_GRID_CONTAINER;
        // this.countryCodeGridGenericName = this.enums.COUNTRY_CODE_GRID_GENERIC_NAME;

        this.countryCodeGridContainer = "loginIdCountryCodeListGridContainer";
        this.countryCodeGridGenericName = "loginIdCountryCodeList";
        this.domain = countryCodeDomain;
        this.countryCodeGridData = [];
        this.uiRouter = uiRouter;
        this.dataService = dataService;
        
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

    loadData() {
        if (this.domain.originalGridData) {
            this.countryCodeGridData = this.domain.originalGridData;
        } else {
            this.countryCodeGridData = [];
        }

        this.countryCodeGridConfig = this.getListGridConfig(this);
    }

    changeSelectedRow(dataGrid) {
        // TODO: need to find how can we fetch dataGrid instance
        // let dataGrid = this.dataGrid.instance;
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getListGridConfig(self) {
        let gridConfig = new GridComponent().getGridDefaultConfig();
        gridConfig.columns = self.getListGridColumns(this.vari[0]);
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

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = e.component.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || lastSelectedRow == {})) {
                    e.component.selectRowsByIndexes(0);
                    self.countryCodeRowData = e.component.getSelectedRowsData()[0];
                    if (self.countryCodeRowData) {
                        this.domain.currentSelectedRecord = self.countryCodeRowData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow(e.component);
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentCountryCodeGridResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            // this.log.info('My filtered datasource', items);
                            self.domain.currentCountryCodeGridResults = items;
                            if (!self.domain.firstLoad) {
                                const newCurrentRecordIndex = items.indexOf(self.domain.currentSelectedRecord);
                                if (newCurrentRecordIndex === -1) {
                                    self.domain.currentRecordIndex = 0;

                                    // will use when parent is converted and used
                                    // self.setRecord(self.domain.currentCountryCodeGridResults[self.domain.currentRecordIndex]); 

                                    self.domain.currentSelectedRecord = self.domain.currentCountryCodeGridResults[self.domain.currentRecordIndex];
                                    self.changeSelectedRow(e.component);
                                } else {
                                    self.domain.currentRecordIndex = newCurrentRecordIndex;
                                }
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
        };

        // gridConfig.stateStoring = initGridStateStoring(self, self.countryCodeGridContainer, self.countryCodeGridGenericName);
        // gridConfig.onToolbarPreparing = (e) => {
        //     getToolBarConfig(e, self, self.countryCodeGridContainer, self.countryCodeGridGenericName, self.gridConfigList, self.vari[0]);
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

    getListGridColumns(lang?) {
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
