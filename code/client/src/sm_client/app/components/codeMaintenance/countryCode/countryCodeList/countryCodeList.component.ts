// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';
import CountryCodeController from '../countryCode.controller';
import GridController from '../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    activatePivotGrid,
    updatePivotGridConfig,
    gridDoubleClick
} from '../../../grid/grid.controller';
import DataSource from 'devextreme/data/data_source';

// import template from './countryCodeList.html';
import { Component } from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import {CountryCodeListService} from './countryCodeList.svc';
import CountryCodeService from '../countryCode.svc'
import CountryCodeDomain from '../countryCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import template from './countryCodeList.html'
// import {Column} from '../../../grid/gridAngular/grid.component'
import controller from './countryCodeList.controller';
// var template = require('./countryCodeList.html');

// let countryCodeListComponent = function(){
//     return {
//         template,
//         controller,
//         restrict: 'E',
//         controllerAs: 'vm',
//         scope: {},
//         bindToController: true
//     };
// };

function getService <T> (serviceName: string, service: T) {
    return {
        provide: service, 
        useFactory: ($injector: any) => $injector.get(serviceName), 
        deps: ['$injector']
    }
}

@Component({
	selector: 'countrycodelist',
	template: template,
    providers:  [ 
        getService('countryCodeService', CountryCodeService), 
        getService('dataService', DataService), 
        getService('countryCodeDomain', CountryCodeDomain), 
        getService('messageDialogBoxService', MessageDialogBoxService), 
        CountryCodeListService,
    ]
  })


export class CountryCodeList  {
    location: any;
    countryCodeListService: any;
    parentScope: any;
    countryCodeGridContainer: string;
    countryCodeGridGenericName: string;
    countryCodeGridData: any[];
    mapSource: DataSource;
    domain: any;
    // gridColumns: Array<Column>;
    // dataSource: DataSource;
    // log: Logger;

    countryCodeGridConfig: { allowColumnReordering: boolean; columnResizingMode: string; allowColumnResizing: boolean; columnAutoWidth: boolean; columnChooser: { visible: boolean; enabled: boolean; height: number; width: number; mode: string; emptyPanelText: string; }; bindingOptions: { dataSource: string; }; editorOptions: { inputAttr: { autocomplete: string; }; }; export: { enabled: boolean; fileName: string; allowExportSelectedData: boolean; }; grouping: { autoExpandAll: boolean; expandMode: string; }; groupPanel: { visible: boolean; }; filterRow: { visible: boolean; }; headerFilter: { visible: boolean; allowSearch: boolean; }; sorting: { mode: string; }; rowAlternationEnabled: boolean; selection: { mode: string; }; paging: { enabled: boolean; }; scrolling: { mode: string; showScrollbar: string; useNative: boolean; scrollByContent: boolean; scrollByThumb: boolean; }; height: number; wordWrapEnabled: boolean; cacheEnabled: boolean; onContentReady: (e: any, showRecordNum: any) => void; onCellClick: (e: any) => void; customizeColumns: (columns: any) => void; onRowScroll: (e: any) => void; onExporting: (e: any) => void; onContextMenuPreparing: (e: any) => void; };
    
    
    constructor(dataService: DataService,countryCodeService: CountryCodeService, countryCodeListService: CountryCodeListService, countryCodeDomain: CountryCodeDomain, messageDialogBoxService: MessageDialogBoxService) {
        // super("countryCodeList",countryCodeService, dataService, null, countryCodeDomain, null, null, null, null, messageDialogBoxService);
        // this.scope = $scope;
        // this.location = $location;
        // this.$state = $state;
        // this.parentScope = $scope.$parent.$parent.vm;
        
        // this.countryCodeListService = countryCodeListService;
        // this.countryCodeGridContainer = this.enums.COUNTRY_CODE_GRID_CONTAINER;
        // this.countryCodeGridGenericName = this.enums.COUNTRY_CODE_GRID_GENERIC_NAME;
        this.domain = countryCodeDomain;
        let self = this;
        this.countryCodeGridData = [];
        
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

        // this.gridColumns = this.getListGridColumns();
        // this.countryCodeGridConfig = this.getListGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.countryCodeGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    // getListGridConfig(self) {
    //     let gridConfig = new GridController().getGridDefaultConfig();
    //     // gridConfig.columns = self.countryCodeListService.getListGridColumns(this.vari[0]);
    //     gridConfig.columns = self.getListGridColumns();
    //     gridConfig.columnAutoWidth = true;
    //     gridConfig.wordWrapEnabled = true;
        
    //     gridConfig.export = {
    //         "enabled": true,
    //         "fileName": "DataFile",
    //         "allowExportSelectedData": true
    //     };
    //     gridConfig.scrolling = {
    //         "mode": 'infinite',
    //         "showScrollbar":   "always",
    //         "useNative":       false,
    //         "scrollByContent": true,
    //         "scrollByThumb":   true
    //     };
    //     gridConfig.height = 500;
    //     gridConfig.bindingOptions = {
    //         "dataSource": 'vm.results'
    //     };
    //     let superOnContentReady = gridConfig.onContentReady;
    //     gridConfig.onContentReady = (e) => {
    //         //  this.log.info('onContentReady');
    //         superOnContentReady(e);
    //         let dataGrid = getGridInstance(self.countryCodeGridContainer);

    //         if (this.domain.originalGridData.length > 0) {
    //             let filter = dataGrid.getCombinedFilter();
    //             // this.log.info('filter', filter);
    //             let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

    //             let lastSelectedRow = self.domain.currentSelectedRecord;
    //             let keys = dataGrid.getSelectedRowKeys();
    //             if (keys.length == 0 && (lastSelectedRow == null || lastSelectedRow == {})) {
    //                 e.component.selectRowsByIndexes(0);
    //                 self.countryCodeRowData = e.component.getSelectedRowsData()[0];
    //                 if (self.countryCodeRowData) {
    //                     this.domain.currentSelectedRecord = self.countryCodeRowData;
    //                 }
    //             } else if (lastSelectedRow) {
    //                 this.changeSelectedRow();
    //             }

    //             self.mapSource.filter(filter ? filter : null);
    //             self.mapSource.sort(sortOptions ? sortOptions : null);

    //             self.domain.currentCountryCodeGridResults = self.mapSource.store()._array;

    //             if (filter || sortOptions) {
    //                 self.mapSource.load()
    //                     .done(function (items) {
    //                         // this.log.info('My filtered datasource', items);
    //                         self.domain.currentCountryCodeGridResults = items;
    //                         if (!self.domain.firstLoad) {
    //                             const newCurrentRecordIndex = items.indexOf(self.domain.currentSelectedRecord);
    //                             if (newCurrentRecordIndex === -1) {
    //                                 self.domain.currentRecordIndex = 0;
    //                                 self.setRecord(self.domain.currentCountryCodeGridResults[self.domain.currentRecordIndex]);
    //                                 self.changeSelectedRow();
    //                             } else {
    //                                 self.domain.currentRecordIndex = newCurrentRecordIndex;
    //                             }
    //                         } else {
    //                             self.domain.firstLoad = false;
    //                         }
    //                     });
    //             }
    //         }
    //     };

    //     gridConfig.stateStoring = initGridStateStoring(self, self.countryCodeGridContainer, self.countryCodeGridGenericName);
    //     gridConfig.onToolbarPreparing = (e) => {
    //         getToolBarConfig(e, self, self.countryCodeGridContainer, self.countryCodeGridGenericName, self.gridConfigList, self.vari[0]);
    //     };

    //     gridConfig.onRowClick = (e) => {
    //         if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
    //             if (gridDoubleClick(e)) {
    //                 this.clearDomainFlags();
    //                 this.$state.go('app.codemaintenance.countrycode.countrycodeformview');
    //             } else {
    //                 this.domain.currentSelectedRecord = e.data;
    //                 this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
    //                 this.changeSelectedRow();
    //             }
    //         }
    //     };

    //     return gridConfig;
    // }

    getListGridColumns(lang?) {
        let columns : Array<Column> = [
            {
                alignment: 'center',
                dataField: 'countryCode',
                caption: 'COUNTY_CODE',
                dataType: 'string'
            },
            {
                alignment: 'center',
                dataField: 'countryName',
                caption: 'COUNTRY_NAME',
                dataType: 'string'
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption: 'REVISED_BY',
                dataType: 'string'
            },
            {
                alignment: 'center',
                dataField: 'dateModifiedValue',
                caption: 'DATE_REVISED',
                dataType : 'date'
            }
        ]
        return columns;
    }
}

export default CountryCodeList;
