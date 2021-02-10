// LINT_TAG FA40AA0E0196B2B4A30C09C8AFD94E7BE5F9638D1BA327692A0896216951948E
'use strict';
import $log from 'hlog';
import TraceableConfigurationController from '../traceableConfiguration.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, gridDoubleClick, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';

class TcListController extends TraceableConfigurationController {
    constructor ( tcListService, dataService, $state, traceableconfigurationdomain, $stateParams, $q, $scope, $location, $timeout, shopfloorexecutiondomain ) {
        super( 'tcList', dataService, traceableconfigurationdomain, tcListService, $state, $stateParams, $q, $scope, $timeout, $location );
        this.scope = $scope;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.domain.clear();
        this.findFormLoaded = {};
        // this.tcdomain = traceableconfigurationdomain;
        this.tcListService = tcListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.tcListGridContainer = this.enums.TC_LIST_GRID_CONTAINER;
        this.tcListConfigGenericName = this.enums.TC_LIST_GRID_GENERIC_NAME;
        var self = this;

        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
        }

        //user to navigate between Traceable Configuration records using the navigation function
        $scope.$on('OPERATION_CHANGED', function(event, arg) {
            $log.info("getTcList OPERATION_CHANGED");
            self.getTcList();
        });

        this.traceableConfigList = [];

        $scope.$on( 'tip:logout', () => {
            $log.info( "tcList tip:logout" );
            self.removeOrAddListeners( false );
            var doLogout = self.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self.logout( true );
            } else {
                self.springlogout();
            }
        } );

        if ( this.vari ) {
            this.tcListGridConfig = this.getListGridConfig( this.vari );
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.tcListGridConfig = self.getListGridConfig( self.vari );
            } );
        }

        if ( this.domain.isShopFloorTc ) {
            this.domain.externalDomain = shopfloorexecutiondomain;
            if ( this.domain.externalDomain ) {
                this.domain.externalDomain.tab = 'TC';
            }
        } else {
            this.domain.externalDomain = null;
        }

        this.queryArg = {
            "queryType":    'SN_TC',
            "accessName":   '',
            "useDefault":   true,
            "loadFunction": this.getTcList,
            "autoLoad":     true,
            "ctx":          this
        };

        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.tcList,
            "paginate": false
        });

        if (this.domain.externalDomain) {
            this.getTcList();
        } else if (this.domain.tcList) {
            this.queryArg.autoLoad = false;
            this.traceableConfigList = this.domain.tcList;
        } else if (this.domain.lastQuery) {
            this.queryArg.autoLoad = false;
            this.getTcList(this.domain.lastQuery);
        }

        this.domain.reportTypeList = [];
        this.getReportTypeList();

        $scope.$on('SEND_QB_PREP', function (event, arg) {
            $log.info("Broadcast for prep_querybuilder");
            $scope.$broadcast("PREP_QUERYBUILDER", self.queryArg);
        });

        // this.tcListGridConfig = this.getListGridConfig( self.vari );
        this.activate();
        this.getSnSetup();
        this.getSnPwadmin();
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
    }

    getReportTypeList() {
        this.dataService.getSnProcReportTypeList().then(data => {
            this.domain.test = data.data.reportTypeList;
            if (!data.message) {
                for (let i = 0; data.data.reportTypeList && i < data.data.reportTypeList.length; i++) {
                    this.domain.reportTypeList.push(data.data.reportTypeList[i].snRptType);
                }
            }
        });
    }

    // Navigation
    prevRecord () {
        $log.info( 'prevRecord' );
        if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex > 0 ) {
            this.domain.currentRecordIndex--;
            this.loadChangedTcRecord();
        }
    }

    nextRecord () {
        $log.info( 'nextRecord' );
        if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentGridResults.length - 1 ) {
            this.domain.currentRecordIndex++;
            this.loadChangedTcRecord();
        }
    }

    firstRecord () {
        $log.info( 'firstRecord' );
        if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
            this.domain.currentRecordIndex = 0;
            this.loadChangedTcRecord();
        }
    }

    lastRecord () {
        $log.info( 'lastRecord' );
        if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
            this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
            this.loadChangedTcRecord();
        }
    }

    loadChangedTcRecord() {
        this.domain.tcSelectedRow = this.domain.currentGridResults[this.domain.currentRecordIndex];
        this.domain.partNumberList = [];
        this.domain.partList = [];
        this.domain.partNumberList.push(this.domain.tcSelectedRow.ulPartNumber);
        this.domain.partList.push({
            "partNo":   this.domain.tcSelectedRow.ulPartNumber,
            "ulsn":     this.domain.tcSelectedRow.ulsn,
            "ulRev":    this.domain.tcSelectedRow.ulRev,
            "partDesc": this.domain.tcSelectedRow.partDescription
        });
        // getGridInstance(this.tcListGridContainer).selectRows(this.domain.tcSelectedRow, false);
        let dataGrid = getGridInstance(this.tcListGridContainer);
        dataGrid.selectRows(this.domain.tcSelectedRow, false);
        this.scrollToSelectedListRow(dataGrid, this.domain.currentRecordIndex );
    }

    getListGridConfig ( vari ) {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.tcListService.getTcListGridColumns( vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.selection = {
            "mode": 'single'
        };
        gridConfig['paging'] = {
            "enabled": false,
            // "pageSize": 7
        };
        gridConfig.scrolling.columnRenderingMode = 'virtual';
        gridConfig.scrolling.rowRenderingMode = 'virtual';
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady( e, true );
            let filter = e.component.getCombinedFilter();
            $log.info('filter', filter);
            let sortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;
            let selectedRows = e.component.getSelectedRowKeys();
            if (selectedRows.length == 0 && !this.domain.tcSelectedRow) {
                e.component.selectRowsByIndexes(0);
                this.domain.tcSelectedRow = e.component.getSelectedRowsData()[0];
                this.domain.partNumberList = [];
                this.domain.partList = [];
                this.domain.currentRecordIndex = 0;
                if (this.domain.tcSelectedRow) {
                    this.domain.partNumberList.push(this.domain.tcSelectedRow.ulPartNumber);
                    this.domain.partList.push({
                        "partNo":   this.domain.tcSelectedRow.ulPartNumber,
                        "ulsn":     this.domain.tcSelectedRow.ulsn,
                        "ulRev":    this.domain.tcSelectedRow.ulRev,
                        "partDesc": this.domain.tcSelectedRow.partDescription
                    });
                }
            } else {
                e.component.selectRows(this.domain.tcSelectedRow, 1);
                this.domain.currentRecordIndex = e.component.getRowIndexByKey(this.domain.tcSelectedRow);
            }

            if (self.mapSource) {
                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentGridResults = self.mapSource.store()._array.slice();

                if (filter || sortOptions) {
                    self.mapSource.load().done(function (items) {
                        self.domain.currentGridResults = items;
                        self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(self.domain.tcSelectedRow);
                    });
                }
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && e.key) {
                if (gridDoubleClick(e)) {
                    this.navigateDetailsPage();
                } else {
                    this.domain.partNumberList = [];
                    this.domain.partList = [];
                    self.domain.tcSelectedRow = e.key;
                    this.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(self.domain.tcSelectedRow);
                    this.domain.partNumberList.push( e.key.ulPartNumber );
                    this.domain.partList.push({
                        "partNo":   e.key.ulPartNumber,
                        "ulsn":     e.key.ulsn,
                        "ulRev":    e.key.ulRev,
                        "partDesc": e.key.partDescription
                    });
                    e.component.selectRows(e.key, false);
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.tcListGridContainer, this.tcListConfigGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, this, this.tcListGridContainer, this.tcListConfigGenericName, this.gridConfigList, this.vari[0] );
        };
        return gridConfig;
    }

    getTcList(params, qsource) {
        if (qsource == 'QF') {
            this.domain.qfQuery = angular.copy(params);
        }
        if (this.domain.externalDomain) {
            if (this.domain.externalDomain.selectedWorkOrderData) {
                let wparams = {
                    "workOrder":    this.domain.externalDomain.selectedWorkOrderData.workOrder,
                    "businessUnit": this.userData.businessUnit
                };
                this.tcListService.getTraceableConfigList(wparams).then(data => {
                    let message = data.message;
                    if (message) {
                        this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                        angular.element('#warningMessageTcList').modal('show');
                        this.traceableConfigList = [];
                        this.domain.tcList = [];
                        this.mapSource = new DevExpress.data.DataSource({
                            "store":    this.domain.tcList,
                            "paginate": false
                        });
                    } else {
                        this.traceableConfigList = data.tcList;
                        this.domain.tcList = this.traceableConfigList;
                        this.mapSource = new DevExpress.data.DataSource({
                            "store":    this.domain.tcList,
                            "paginate": false
                        });
                    }
                });
            }
        } else {
            this.domain.lastQuery = params;
            if (params) {
                this.tcListService.queryTraceableList(params).then(data => {
                    let message = data.message;
                    if (message) {
                        this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                        angular.element('#warningMessageTcList').modal('show');
                    } else {
                        this.traceableConfigList = data.tcList;
                        this.domain.tcList = this.traceableConfigList;
                        this.mapSource = new DevExpress.data.DataSource({
                            "store":    this.domain.tcList,
                            "paginate": false
                        });
                    }
                });
            }
        }
    }

    // www.devexpress.com/Support/Center/Question/Details/T501746/dxdatagrid-how-to-scroll-to-the-selected-row-on-another-page
    scrollToSelectedListRow(dataGrid, rowIndex) {
        if (rowIndex >= 0) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor(rowIndex / pgSize);
            if (pageIndex !== dataGrid.pageIndex()) {
                dataGrid.pageIndex(pageIndex);
            }
        }
    }

    navigateDetailsPage() {
        if (this.domain.isShopFloorTc ) {
            this.$state.go( 'app.shopfloorexecution.sfetraceableconfiguration.sfetcdetail' );
        } else {
            this.$state.go( 'app.traceableconfiguration.tcdetail' );
        }
    }

    triggerLimitInput() {
        if (this.processReport.limitNoOfLvls) {
            this.disableLimitInput = !(this.processReport.limitNoOfLvls == true);
        } else {
            this.disableLimitInput = true;
        }
    }

    reportTypeChanged() {
        if (this.processReport.reportType != 'configManagement') {
            this.disableDeviceHistoryReportOpt = false;
            this.disableConfigManagementReportOpt = true;
        } else {
            this.disableDeviceHistoryReportOpt = true;
            this.disableConfigManagementReportOpt = false;
        }
    }

    initializeUpperLvlValuesForReport() {
        this.processReport.serialNumber = this.domain.tcSelectedRow.ulSerialNumber ? this.domain.tcSelectedRow.ulSerialNumber : "";
        this.processReport.partNumber = this.domain.tcSelectedRow.ulPartNumber ? this.domain.tcSelectedRow.ulPartNumber : "";
        this.processReport.lotCode = this.domain.tcSelectedRow.ulLotCode ? this.domain.tcSelectedRow.ulLotCode : "";
        this.processReport.heatCode = this.domain.tcSelectedRow.ulHeatCode ? this.domain.tcSelectedRow.ulHeatCode : "";
        this.processReport.dateCode = this.domain.tcSelectedRow.ulDateCode ? this.domain.tcSelectedRow.ulDateCode : "";
        this.processReport.traceCode = this.domain.tcSelectedRow.ulTraceCode ? this.domain.tcSelectedRow.ulTraceCode : "";
        this.processReport.workOrder = this.domain.tcSelectedRow.workOrder ? this.domain.tcSelectedRow.workOrder : "";
    }

    allowPrintReport() {
        return this.domain.tcSelectedRow ? true : false;
    }

    openReportModal() {
        this.processReport = {
            'reportType':             'configManagement',
            'includeNcs':             false,
            'generateLabelFiles':     false,
            'includeComments':        false,
            'includeCustomSerialNum': false,
            'includePartDesc':        true,
            'includeImageHeader':     true,
            'reportOptionConfig':     'byChain',
            'reportOptionDevice':     'byHistory',
            'levelLimit':             10,
            'limitNoOfLvls':          false
        };
        this.disableLimitInput = true;
        this.reportTypeChanged();
        if (this.domain.tcSelectedRow) {
            this.initializeUpperLvlValuesForReport();
        }
        angular.element('#processReport').modal('show');
    }

    downloadReport() {
        let params = this.prepParamsForReport();
        this.tcListService.getValidationResultForUpplorLevel(params).then( data => {
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                angular.element('#warningMessageTcReport').modal('show');
            } else {
                if (this.validateReportRequestData()) {
                    let form = this.constructDownloadForm();
                    form.submit();
                    document.body.removeChild(form);
                }
            }
        });
        return;
    }

    constructDownloadForm() {
        this.API_BASE_URL = this.dataService.API_BASE_URL;
        var url = this.API_BASE_URL + "tc/get" + "ConfigurationOrHistoryReport";
        var form = document.createElement("form");
        form.method = "POST";
        form.action = url;
        form.encoding = "application/x-www-form-urlencoded";

        this.addFieldsToDownloadForm(form);

        document.body.appendChild(form);

        return form;
    }

    addFieldsToDownloadForm(form) {
        let params = this.prepParamsForReport();

        Object.keys(params).forEach(function (key) {
            var value = params[key];

            var hiddenField = document.createElement("input");
            hiddenField.setAttribute("type", "hidden");
            hiddenField.setAttribute("name", key);
            hiddenField.setAttribute("value", value);

            form.appendChild(hiddenField);
        });
    }

    prepParamsForReport() {
        let params = {
            ...this.processReport,
            'businessUnit': this.userData.businessUnit
        };
        return params;
    }

    validateReportRequestData() {
        let isValid = true;
        if (!this.userData.businessUnit) {
            $log.info("Select Nonconformance before continue.");
            isValid = false;
        }
        return isValid;
    }

    openPartNumberFindForm() {
        this.findFormLoaded.partNumber = true;
        setTimeout(() => {
            openPartNumberFindForm(this, true);
        }, 0);
    }

    partNumberFindFormGridClickOK ( row ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if (row && row[0].partNumber) {
            this.processReport.partNumber = row[0].partNumber;
        }
    }
}

export default TcListController;
