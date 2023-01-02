// LINT_TAG 45F0FB1D563AFBC2C811B54FE8CAC201837BB5D89702D631E415217B5E5EC476
'use strict';
import $log from 'hlog';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import lodash from "lodash";
import { CorrectiveActionCommonController } from '../correctiveActionCommon.controller';
import { CorrectiveActionDomain } from '../correctiveAction.domain';
import { CorrectiveActionService } from '../correctiveAction.svc';
import { TipSharedService } from '../../../sharedTools/tipSharedService.service';
import { NotificationService } from '../../../common/notification/notification.svc';
import { CaListService } from './caList.svc';
import { UIRouter } from '@uirouter/core';
import { TipGridColumn, TipGridConfig } from '../../tipBasicComponents/grid/grid.types';
import DataSource from 'devextreme/data/data_source';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { GridHelper } from '../../tipBasicComponents/grid/gridHelper.util';
import { QueryParamsType } from '../../tipBasicComponents/query-builder/query-builder.types';
import { CAListResultDTO } from '../../../common/dataservice/dto/cAListResultDTO.model';
import { firstValueFrom } from '../../../utils/observableUtils';
import dxDataGrid from 'devextreme/ui/data_grid';
import { QueryRequestDTO } from '../../../common/dataservice/dto/queryRequestDTO.model';
import DataService from '../../../common/dataservice/dataService';


export interface CaProcessQueryParams extends QueryRequestDTO {
    previewQuery?: boolean;
}
@Component({
    templateUrl: './caList.html',
    selector: 'ca-list'
})
export class CaListComponent extends CorrectiveActionCommonController implements OnInit, OnDestroy, AfterViewInit {
    passedQuery: any;
    caListGridContainer: string;
    caListConfigGenericName: string;
    firstLoad: boolean;
    caListGridData: CAListResultDTO[];
    mapSource: DataSource;
    filter: any;
    sortOptions: any;
    autoload: boolean;
    addCol: { showLine?: any };
    queryArg: any;
    caListGridConfig: TipGridConfig<CAListResultDTO>;
    caListGridHelper: GridHelper;
    lastRowCLickedId: number;
    clickTimer: any;
    @ViewChild(GridComponent) caListGrid: GridComponent;
    internalUser: boolean;
    caRowData: any;
    caPwadmin: any;

    constructor(private caListService: CaListService, public dataService: DataService, public uiRouter: UIRouter,
        public domain: CorrectiveActionDomain, public tipSharedService: TipSharedService,
        public notificationService: NotificationService,
        public correctiveActionService: CorrectiveActionService) {
        super('caList', dataService, uiRouter, domain, tipSharedService, notificationService, correctiveActionService);

        if (uiRouter.globals.current.params) {
            this.passedQuery = uiRouter.globals.current.params.data.params;
            $log.info("passedQuery: ", this.passedQuery);
            this.domain.showDetailed = this.passedQuery.taskPlanQuery ? true : false;
        }

        this.caListService = caListService;
        this.caListGridContainer = 'caListGridContainer';
        this.caListConfigGenericName = this.enums.CORRECTIVE_ACTION_LIST_GENERIC_NAME;
        this.firstLoad = true;
        this.caListGridData = [];
        this.mapSource = null;
        this.filter = null;
        this.sortOptions = null;
        this.domain.setProcessEnabled(false);
        this.internalUser = (this.userData.restrictSupplier == null ? true : false);
        $log.info("internalUser: ", this.internalUser, this.userData.suppliers.length);
        this.domain.sName = this.uiRouter.globals.current.name;

        this.autoload = ((this.domain.currentGridResults && this.domain.currentGridResults.length > 0) || this.passedQuery) ? false : true;
        this.domain.setIsStateFromCaUIConfig(false);
        // this.applyMenuItemAccess ();
        $log.info("autoload: ", this.autoload);

        this.addCol = {};
        this.addCol.showLine = { "val": this.domain.showDetailed === true, "display": "SHOW_LINE_DET" };

        this.queryArg = {
            "queryType": 'CA',
            "accessName": '',
            "useDefault": true,
            "loadFunction": this.loadCAList,
            "autoLoad": this.autoload,
            "ctx": this,
            "addCol": this.addCol
        };

        this.domain.currentTab = this.name;
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "CA_RECORD_CHANGED", () => {
            this.changeSelectedRow(false);
        });

        if (this.passedQuery) {
            this.loadCAList(this.passedQuery);
            this.passedQuery = null;
        } else if (this.domain.getCurrentGridResults() && this.domain.getCurrentGridResults().length > 0 && !this.passedQuery) {
            this.caListGridData = this.domain.getGridResults();
            this.mapSource = new DataSource({
                "store": this.caListGridData,
                "paginate": false,
                "pageSize": 8
            });
            // this.timeout(() => {
            //     this.setPivotGridConfig();
            // }, 100);
        } else {
            this.refreshData();
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.caListGridHelper = new GridHelper(this.dataService, this.caListGridContainer, this.caListConfigGenericName, this.caListGrid.getGridInstance());
        if (this.vari) {
            this.caListGridConfig = this.getListGridConfig(this.vari);
        } else {
            this.tipSharedService.rootScope.$on('LANGUAGE_READY', () => {
                this.vari = this.dataService.returnLanguage();
                this.caListGridConfig = this.getListGridConfig(this.vari);
            });
        }
    }

    refreshData() {
        if (this.domain.query) {
            this.queryArg.autoLoad = false;
            var params = this.domain.query;
            this.loadCAList(params);
        }
    }

    // applyMenuItemAccess () {
    //     this.domain.userHasEditAccess = false;
    //     if ( super.getUserCanViewPage( this, this.userData.menuAccessMap.CAfrmCaProcess1 ) ) {
    //         if ( super.getUserHasEditAccess( this, this.userData.menuAccessMap.CAfrmCaProcess1 ) ) {
    //             this.domain.userHasEditAccess = true;
    //         }
    //     } else {
    //         this.warningMessage = this.vari[0].NOT_AUTHORIZED_CA_NEW;
    //         this.$state.go( 'error', { "data": this.warningMessage } );
    //     }
    // }

    dummyQuery() {
        const params = { "queryType": "CA", "conditions": "{\"relation\":\"AND\",\"conditions\":[{\"columnValue\":53,\"operationValue\":\"6\"}]}", "showLine": false, "supplierSiteCodeMap": {} };
        this.loadCAList(params);
    }


    getListGridConfig(vari) {
        let self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.caListGridContainer, true);
        gridConfig.columns = this.caListService.getListGridColumns(vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'row',
            'allowUpdating': false,
            // 'allowDeleting': false,
            // 'allowAdding': false,
        };
        gridConfig.selection = {
            "mode": 'multiple'
        };
        gridConfig.export = {
            "enabled": this.domain.getCaPwadmin()?.alwProcessGridExport == 'T',
            "allowExportSelectedData": this.domain.getCaPwadmin()?.alwProcessGridExport == 'T'
        };
        gridConfig.selection = {
            //mode: this.domain.getCaPwadmin().alwProcessRptPrint == 'T' ? 'multiple' : 'single'
            mode : 'multiple',
            allowSelectAll: true,
            showCheckBoxesMode: 'always'
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns) => {
            superCustomizeColumns(columns);
            let detailedColumns = self.caListService.getDetailedPartListGridColumns(vari[0]);
          if (gridConfig.columns) {
            for (let column of gridConfig.columns) {
                for (let detailedColumn of detailedColumns) {
                    if (column['dataField'] == detailedColumn.dataField) {
                        column['visible'] = self.domain.showDetailed;
                        break;
                    }
                }
            }
          }
           
        };

        gridConfig.paging = {
            "enabled": false,
            "pageSize": 8
        };
        gridConfig.scrolling.columnRenderingMode = 'virtual';
        // gridConfig.scrolling.rowRenderingMode = 'virtual';
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info(`onContentReady start: ${new Date().getTime() - this.domain.startMs}`);
            e.component.beginUpdate();
            superOnContentReady(e);

            $log.info('onContentReady', e);
            var dataGrid = e.component;
            if (self.domain.getCurrentGridResults() && self.domain.getCurrentGridResults().length > 0 && self.firstLoad && dataGrid.pageSize() != 0) {
                self.firstLoad = false;
                self.filter = dataGrid.getCombinedFilter();
                $log.info('filter', self.filter);
                self.sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                dataGrid.option("paging.pageIndex", 0);
                var lastSelectedRow = self.domain.getSelectedListRow();
                var keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && lastSelectedRow == null) {
                    e.component.selectRowsByIndexes([0]);
                    if (e.component.getSelectedRowsData()[0]) {
                        self.domain.setSelectedListRow(e.component.getSelectedRowsData()[0]);
                        self.caRowData = e.component.getSelectedRowsData()[0];
                        self.caRowData.isCaViewOnly = true;
                        let defer = self.getCA(self.caRowData);
                        defer.then(data => {
                            if (!data?.message || data.messageType === 'INFO') {
                                super.updateDomainData(data);
                            }

                            self.caRowData.isCaViewOnly = false;
                            self.setCaTypeAllowEdit(self);
                        });
                    }
                } else if (lastSelectedRow) {
                    self.changeSelectedRow(false);
                    this.setCurrentRecord(lastSelectedRow);
                    self.setCaTypeAllowEdit(self);
                }

                if (self.mapSource) {
                    self.mapSource.filter(self.filter ? self.filter : null);
                    self.mapSource.sort(self.sortOptions ? self.sortOptions : null);
                    self.domain.setCurrentGridResults(self.mapSource.store() ? (this.mapSource.store() as any)._array.slice() : []);

                    let self_ = this;
                    if (self.filter || self.sortOptions) {
                        self_.mapSource.load()
                            .then(function (items) {
                                $log.info('My filtered datasource', items);
                                self_.domain.setCurrentGridResults(items);
                                if (!self_.domain.selectedListRow || self_.domain.currentGridResults.indexOf(self_.domain.selectedListRow) < 0) {
                                    self_.domain.currentCaRecordIndex = 0;
                                    self_.domain.selectedListRow = self_.domain.currentGridResults[0];
                                }
                                self_.changeSelectedRow();
                            });
                    }
                }
            }

            if (self.domain.getCurrentGridResults() && self.domain.getCurrentGridResults().length > 0) {
                let newFilter = dataGrid.getCombinedFilter();
                $log.info('filter', newFilter);
                let newSortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                if (JSON.stringify(newFilter) !== JSON.stringify(self.filter) || JSON.stringify(newSortOptions) !== JSON.stringify(self.sortOptions)) {
                    self.sortOptions = newSortOptions;
                    self.filter = newFilter;

                    if (self.mapSource) {
                        self.mapSource.filter(self.filter ? self.filter : null);
                        self.mapSource.sort(self.sortOptions ? self.sortOptions : null);

                        self.domain.setCurrentGridResults(self.mapSource.store() ? (this.mapSource.store() as any)._array.slice() : []);
                        let self_ = this;
                        if (newFilter || newSortOptions) {
                            self_.mapSource.load()
                                .then(function (items) {
                                    $log.info('My filtered datasource', items);
                                    self.domain.setCurrentGridResults(items);
                                    // if ( !self_.firstLoad ) {
                                    //     self_.domain.currentCaRecordIndex = 0;
                                    //     self_.setRecord( ( self_.domain.getCurrentGridResults()[self_.domain.currentCaRecordIndex] ), self_.parentScope );
                                    //     self.changeSelectedRow();
                                    // } else {
                                    //     self_.firstLoad = false;
                                    // }
                                });
                        }
                    }
                }
            }
            e.component.endUpdate();
            $log.info(`onContentReady end: ${new Date().getTime() - this.domain.startMs}`);
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            //Unlock ca record unselected row
            if (e.currentDeselectedRowKeys.length > 0) {
                //Unlock ca record unselected row
                super.unlockCa(e.currentDeselectedRowKeys[0].casn, true);
            }
            this.domain.allSelectedListRows = e.selectedRowsData;
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                $log.info('onRowClick', e);
                // standard gridDoubleClick doesn't work, as we need both single & double click.
                // the only difference is whether or not we navigate to the new page
                if ((self.clickTimer && self.lastRowCLickedId === e.rowIndex)) {
                    $log.info("rowIndex: ", e.rowIndex);
                    clearTimeout(self.clickTimer);
                    self.clickTimer = null;
                    self.lastRowCLickedId = e.rowIndex;
                    self.getDataAndGo(e.data);
                } else {
                    self.lastRowCLickedId = e.rowIndex;
                    $log.info("lastRowCLickedId: ", self.lastRowCLickedId);
                    self.clickTimer = setTimeout(function () {
                        //single click
                        $log.info("single");
                        if (e.data) {
                            self.domain.setSelectedListRow(e.data);
                            self.domain.currentCaRecordIndex = self.domain.currentGridResults.indexOf(e.data);
                            self.caRowData = e.data;
                            self.caRowData.isCaViewOnly = true;
                            let defer = self.getCA(self.caRowData, true);
                            defer.then(data => {
                                if (!data?.message || data.messageType === 'INFO') {
                                    self.updateDomainData(data);
                                }

                                self.caRowData.isCaViewOnly = false;
                                self.setCaTypeAllowEdit(self);
                            });
                            self.changeSelectedRow(false);
                        }
                    }, 400);
                }
                self.lastRowCLickedId = e.rowIndex;
            }
        };
        gridConfig.onRowPrepared = (e) => {
            $log.info('onRowPrepared', e);
            if (e.rowType == 'data') {
                self.formatRows(e);
            }
        };
        gridConfig.stateStoring = this.caListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.caListGridHelper.getToolBarConfig(gridConfig.columns);
            //Add refresh button
            gridConfig.toolbar?.items?.push({
                "location": "after",
                "widget": "dxButton",
                "options": {
                    "hint": self.vari[0].REFRESH,
                    "icon": "refresh",
                    "onClick": function () {
                        self.refreshData();
                    }
                }
            });

            //Add conditional formatting icons
            // gridConfig.toolbar?.items?.unshift({
            //     "location": "after",
            //     "widget": "dxButton",
            //     "options": {
            //         "hint": self.vari[0].CONDITIONAL_FORMATTING,
            //         "disabled": false,
            //         "icon": "fa fa-dashboard",
            //         "onClick": function () {
            //             self.openConditionalFormattingModal();
            //         },
            //     }
            // });

            //Add pivot grid button
            // activatePivotGrid(e, this.vari[0], this.findFormLoaded, 'caListPivot');
        return gridConfig;
    }


    loadCAList(params?: any, qsource ?:any) {
        if (qsource == 'QF') {
            this.domain.qfQuery = lodash.cloneDeep(params);
        }
        this.domain.currentCaRecordIndex = 0;
        this.domain.query = params;
        params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;
        $log.info(`queryCAList start: ${new Date().getTime() - this.domain.startMs}`);
        this.tipSharedService.angularDataService.queryCAList(params)
            .subscribe(data => {
                $log.info(`queryCAList received: ${new Date().getTime() - this.domain.startMs}`);
                $log.info('loadCAList Received: ', data);
                if (data.body.message && data.body.messageType != "INFO") {
                    this.showWarningMessage(data.body.message);
                } else {
                    if (data.body.message) {
                        this.showWarningMessage(data.body.message);
                    }
                    // this.pivotGridConfig = {};
                    // this.loadPivotGrid = false;
                    $log.info("loadCAList.messageType: " + data.body.messageType);
                    this.caListGridData = data.body.caresponseDTO ? data.body.caresponseDTO : [];
                    this.updateDateGridColumnsToMapSource();
                    this.domain.setSelectedListRow(null);
                    this.caPwadmin = data.body.caPwadmin;
                    this.domain.setCaPwadmin(this.caPwadmin);
                    this.mapSource = new DataSource({
                        "store": this.caListGridData,
                        "paginate": false,
                        "pageSize": 8
                    });
                    this.firstLoad = true;
                    this.domain.setCurrentGridResults(this.caListGridData);
                    this.domain.setGridResults(this.caListGridData);
                    if (this.caListGridData && this.caListGridData.length == 1 && params.previewQuery != true) {
                        this.domain.currentCaRecordIndex = 0;
                        this.domain.setSelectedListRow(this.caListGridData[0]);
                        this.getDataAndGo(this.domain.getSelectedListRow());
                    }
                    this.updateColumns(params.showLine, this.vari);
                    // this.timeout(() => {
                    //     this.loadPivotGrid = true;
                    //     this.setPivotGridConfig();
                    // }, 100);
                    // this.setGridOptions();
                }
            });
    }

    
    updateColumns(showDetailed, vari) {
        this.domain.showDetailed = showDetailed;
        let datagrid = this.caListGrid.getGridInstance();
        datagrid.beginUpdate();
        let detailedColumns = this.caListService.getDetailedPartListGridColumns( vari[0] );
        if (this.caListGridConfig && this.caListGridConfig.columns) {
            for (let column of this.caListGridConfig.columns) {
                for (let detailedColumn of detailedColumns) {
                    if (column['dataField'] == detailedColumn.dataField) {
                        datagrid.columnOption(column['dataField'], 'visible', this.domain.showDetailed);
                        break;
                    }
                }
            }
        }
        datagrid.endUpdate();
    }

    getDataAndGo(source) {
        this.getCA( source ).then( data => {
            $log.info( 'Received Selected Row Data: ', data );
            if ( data?.message && data.messageType === 'ERROR' ) {
                this.uiRouter.stateService.go( 'error', { "data": data.message } );
            } else {
                if ( data ) {
                    this.domain.currentCaRecordIndex = this.domain.currentGridResults.indexOf( source );
                    this.domain.setSelectedListRow( this.domain.currentGridResults[this.domain.currentCaRecordIndex] );
                    super.updateDomainData( data );
                    // this.domain.setDomainData( data );
                    this.navigateToIdentificationTab( data.caResults );
                }
            }
        } );
    }

    //**Get all the data to process CA and store into domain for use in another tabs*/
    getCA(rowData?: any, hideLoadPanel?: boolean) {
        return firstValueFrom(this.caListService.getCaData(rowData, hideLoadPanel));
    }

    changeSelectedRow (preserve?: any) {
        this.domain.clearPreviousStateData();
        let dataGrid = this.caListGrid.getGridInstance();
        if (dataGrid.pageSize() != 8) {
            dataGrid.pageSize(8);
        }
        if (this.domain.allSelectedListRows && this.domain.allSelectedListRows.length > 1) {
            dataGrid.selectRows( this.domain.allSelectedListRows, preserve );
        } else {
            dataGrid.selectRows( [this.domain.selectedListRow], preserve );
            dataGrid.selectRowsByIndexes([this.domain.currentCaRecordIndex]);
        }
        this.scrollToSelectedListRow(dataGrid, this.domain.currentCaRecordIndex);
        let caData = this.domain.getCaData();
        let caRecordRec = caData ? caData.caResults : {};
        this.domain.setHeaderInfo(caRecordRec);
        dataGrid.refresh();
        dataGrid.repaint();
    }

    scrollToSelectedListRow(dataGrid: dxDataGrid, rowIndex: number) {
        if (rowIndex >= 0) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor(rowIndex / pgSize);
            if (pageIndex !== dataGrid.pageIndex()) {
                dataGrid.pageIndex(pageIndex);
            }
        }
    }

    updateDateGridColumnsToMapSource() {
        var datagrid = this.caListGrid.getGridInstance();
        var columnCount = datagrid.columnCount();
        var dateFields = [];

        for (var i = 0; i < columnCount; i++) {
            var column = datagrid.columnOption(i);
            if (column.dataType && (column.dataType == 'datetime' || column.dataType == 'date')) {
                dateFields.push(column['dataField']);
            }
        }

        for (var j = 0; j < this.caListGridData.length; j++) {
            for (var k = 0; k < dateFields.length; k++) {
                if (this.caListGridData[j][dateFields[k]]) {
                    this.caListGridData[j][dateFields[k]] = new Date(this.caListGridData[j][dateFields[k]]);
                }
            }
        }
    }

    queryData(queryParams: QueryParamsType) {
        this.loadCAList(queryParams.params);
    }


    // openMassCommentReass() {
    //     this.findFormLoaded.massReassComm = true;
    //     setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
    //         let selectRows = gridGetSelectedRowsDataAll(this.caListGridContainer);
    //         selectRows = this.arrayUnique(selectRows);
    //         if (selectRows.length > 0) {
    //             let selectedRowData = [];
    //             this.paramsForRecLock = {
    //                 "recordLokingList": [],
    //                 "operationType":    "LOCK"
    //             };
    //             let recListForLockingRecord = [];
    //             for (let i = 0;i < selectRows.length;i++) {
    //                 let rec = {
    //                     "caNumber":     selectRows[i].canumber,
    //                     "casn":         selectRows[i].casn,
    //                     "caStatus":     selectRows[i].caStatus,
    //                     "businessUnit": selectRows[i].businessUnit,
    //                     "caWhoResp":    selectRows[i].caWhoResp
    //                 };
    //                 let rec2 = {
    //                     "lockSN":       selectRows[i].casn,
    //                     "moduleCode":   "CA",
    //                     "businessUnit": selectRows[i].businessUnit,
    //                     "loginId":      this.userData.loginId
    //                 };
    //                 selectedRowData.push(rec);
    //                 recListForLockingRecord.push(rec2);
    //             }
    //             this.paramsForRecLock.recordLokingList = recListForLockingRecord;
    //             this.dataService.massLockRecords(this.paramsForRecLock);
    //             openMassReassCommForNcCa(this, "CA", selectedRowData);
    //         }
    //     }, 0);
    // }

    // arrayUnique (arr) {
    //     return arr.filter(function(item, index) {
    //         return arr.indexOf(item) >= index;
    //     });
    // }

    // cancelMassReassComm() {
    //     this.paramsForRecLock.operationType = "UNLOCK";
    //     this.dataService.massLockRecords(this.paramsForRecLock);
    // }

    // massCommentsReassignEnable() {
    //     if (this.domain.caPwadmin.allowMassComments == 'T') {
    //         return true;
    //     }
    //     return false;
    // }

    formatRows(e) {
        $log.info("formatRows", e);
        // if (e.rowType == 'data') {
        //     for (let i = 0; i < this.formattingConditions.length; i++) {
        //         let cf = this.formattingConditions[i];
        //         if ( cf.enabled == 'T') {
        //             let appliesToRow = this.processFormatGroup(cf.details, e.data);
        //             //If condition conflicts with each other than later condition will override previous condition
        //             if (appliesToRow && cf.fillColor) {
        //                 e.rowElement.css('background', cf.fillColor);
        //                 e.rowElement.removeClass("dx-row-alt");
        //             }
        //             if (appliesToRow && cf.textColor) {
        //                 e.rowElement.css('color', cf.textColor);
        //             }
        //         }
        //     }
        // }
    }


    // processFormatGroup(group, data) {
    //     $log.info("processFormatGroup", group);
    //     let relation = group.relation;
    //     let conditions = group.conditions;
    //     if (relation == 'AND') {
    //         for (let i = 0; i < conditions.length; i++) {
    //             let obj = conditions[i];
    //             let res;
    //             if (obj.conditions) {
    //                 res = this.processFormatGroup(obj, data);
    //             } else {
    //                 res = this.processFormatCriteria(obj, data);
    //             }
    //             if (!res) {
    //                 return false;
    //             }
    //         }
    //         return true;
    //     } else {
    //         for (let i = 0; i < conditions.length; i++) {
    //             let obj = conditions[i];
    //             let res;
    //             if (obj.conditions) {
    //                 res = this.processFormatGroup(obj, data);
    //             } else {
    //                 res = this.processFormatCriteria(obj, data);
    //             }
    //             if (res) {
    //                 return true;
    //             }
    //         }
    //         return false;
    //     }
    // }

    // nextEscDateProcess(lval, compare, rarr) {
    //     let res = false;
    //     for (let i = 0; i < rarr.length; i++) {
    //         let val = rarr[i];
    //         this.currentDate = new Date();
    //         this.currentDate.setHours(0, 0, 0, 0);
    //         let currentDate = moment(this.dateToFrmtDate(this.currentDate));
    //         let expirationDate = moment(this.dateToFrmtDate(lval)).toDate();
    //         let updatedDate = currentDate.add(val, 'days').toDate();
    //         switch (compare) {
    //             case "EQUALS2":
    //                 if (currentDate.add(val, 'days').isSame(expirationDate, 'day')) {
    //                     return true;
    //                 }
    //                 break;
    //             case "NOTEQ2":
    //                 if (!currentDate.add(val, 'days').isSame(expirationDate, 'day')) {
    //                     return true;
    //                 }
    //                 break;
    //             case "GTEQ2":
    //                 if (updatedDate <= expirationDate) {
    //                     return true;
    //                 }
    //                 break;
    //             case "LTEQ2":
    //                 if (updatedDate >= expirationDate) {
    //                     return true;
    //                 }
    //                 break;
    //             default:
    //                 break;
    //         }
    //     }
    //     return res;
    // }

    // numberProcess(lval, compare, rarr) {
    //     let res = false;
    //     for (let i = 0; i < rarr.length; i++) {
    //         let val = rarr[i];
    //         switch (compare) {
    //             case "EQUALS":
    //                 if (lval == val) {
    //                     res = true;
    //                 }
    //                 break;
    //             case "NOTEQ":
    //                 if (lval != val) {
    //                     res = true;
    //                 }
    //                 break;
    //             case "GTEQ":
    //                 if (lval >= val) {
    //                     res = true;
    //                 }
    //                 break;
    //             case "LTEQ":
    //                 if (lval <= val) {
    //                     res = true;
    //                 }
    //                 break;
    //             default:
    //                 break;
    //         }
    //     }
    //     return res;
    // }

    // processFormatCriteria(crit, data) {
    //     $log.info("processFormatCriteria: ", crit, data);
    //     let arr = crit.criteriaValue;
    //     if (this.isNullOrUndefined(arr)) {
    //         return false;
    //     }
    //     switch (crit.columnValue) {
    //         case "caNextEscDate":
    //             if (data.nextEscDate ) {
    //                 // return this.nextEscDateProcess(data.nextEscDate, crit.operationValue, arr);
    //                 for (let i = 0; i < arr.length; i++) {
    //                     let val = arr[i];
    //                     if (data.nextEscDate) {
    //                         data.nextEscDate = this.dateToFrmtDate(data.nextEscDate);
    //                         return this.nextEscDateProcess(data.nextEscDate, crit.operationValue, arr);
    //                     }
    //                 }
    //             } else {
    //                 return false;
    //             }
    //             break;
    //         case "caPriority":
    //             if (data.caDocumentPriority) {
    //                 return this.numberProcess(data.caDocumentPriority, crit.operationValue, arr);
    //             } else {
    //                 return false;
    //             }
    //         case "caStatus":
    //             if (data.caStatus) {
    //                 let obj = arr.find(function (o) {
    //                     return o == data.caStatus;
    //                 });
    //                 switch (crit.operationValue) {
    //                     case "INLIST7":
    //                         if (obj) {
    //                             return true;
    //                         } else {
    //                             return false;
    //                         }
    //                     case "NOTINLIST7":
    //                         if (obj) {
    //                             return false;
    //                         } else {
    //                             return true;
    //                         }
    //                     default:
    //                         break;
    //                 }
    //             }
    //             return false;
    //         default:
    //             return false;
    //     }
    // }

    // setPivotGridConfig() {
    //     let columns = this.buildAdditionalGridColumns();
    //     this.pivotGridConfig = updatePivotGridConfig(this.caListGridData, this.pivotGridContainer, this, this.gridConfigList, this.pivotGridGenericName, columns);
    //     this.pivotGridConfig.stateStoring = initGridStateStoring(this, this.pivotGridContainer, this.pivotGridGenericName);
    //     this.pivotGridConfig.pivotgridcontainer = this.pivotGridContainer;
    //     this.pivotGridConfig.stategenericname = this.pivotGridGenericName;
    // }

    // buildAdditionalGridColumns() {
    //     let dataGrid = getGridInstance(this.caListGridContainer);
    //     let columns = this.caListService.getListGridColumns(this.vari[0]);

    //     let additionalColumns = this.getAdditionalGridColumns(dataGrid, this.caListGridData, columns, []);
    //     additionalColumns = additionalColumns && additionalColumns.length > 0 ? additionalColumns : columns;
    //     return additionalColumns;
    // }

}
