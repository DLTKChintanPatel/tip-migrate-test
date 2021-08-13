// LINT_TAG B3986649A8006BA0E9FCE0DC79E9935913484780F294F1961DA57F2D181390E3
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import TraceableConfigurationController from '../traceableConfiguration.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, gridDoubleClick, getToolBarConfig,
    initGridStateStoring, getAllSortOptions } from '../../grid/grid.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openAssetNumberFindForm } from '../../common/assetNumberFindForm/assetNumberFindForm.controller';
import { downloadFileFromServer } from '../../common/downloadFile/downloadFile.controller';
import { runClockOn } from '../../common/sfeClock/sfeClock.controller';

class TcListController extends TraceableConfigurationController {
    constructor ( tcListService, traceableconfigurationservice, dataService, $state, traceableconfigurationdomain, $stateParams, $q, $scope, $location, $timeout, shopfloorexecutiondomain, messageDialogBoxService ) {
        super( 'tcList', dataService, traceableconfigurationdomain, traceableconfigurationservice, $state, $stateParams, $q, $scope, $timeout, $location );
        this.scope = $scope;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.$timeout = $timeout;
        this.domain.clear();
        this.findFormLoaded = {};
        // this.tcdomain = traceableconfigurationdomain;
        this.tcListService = tcListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.tcListGridContainer = this.enums.TC_LIST_GRID_CONTAINER;
        this.tcListConfigGenericName = this.enums.TC_LIST_GRID_GENERIC_NAME;
        this.tcCompletionApprovalGridContainer = this.enums.TC_LIST_GRID_CONTAINER;
        this.tcCompletionApprovalGridGenericName = this.enums.TC_LIST_GRID_GENERIC_NAME;
        this.messageDialogBoxService = messageDialogBoxService;
        this.isScreenViewOnly = this.userData.menuAccessMap.SNfrmSnConfiguration5.accessType != "E";
        this.traceableConfigurationService = traceableconfigurationservice;
        this.needListRefresh = false;

        if (this.domain.tcListLoadedFromSFE != this.domain.isShopFloorTc) {
            this.domain.tcList = [];
            this.domain.tcSelectedRow = null;
            this.domain.allSelectedListRows = [];
            this.domain.currentRecordIndex = -1;
            this.domain.tcListLoadedFromSFE = this.domain.isShopFloorTc;
        }

        var self = this;

        if (!this.objectIsEmpty(this.domain.snUpperLevelFromModal)) {
            this.openTcCompletionApprovalModal();
        } else {
            this.domain.tcCompletionApprovalGridData = [];
        }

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

        this.loadMapSource();

        if (this.domain.externalDomain) {
            this.getTcList();
        } else if (this.domain.tcList && !this.domain.listRefreshForDetail) {
            this.queryArg.autoLoad = false;
            this.traceableConfigList = this.domain.tcList;
        } else if (this.domain.lastQuery) {
            this.queryArg.autoLoad = false;
            this.domain.listRefreshForDetail = false;
            this.getTcList(this.domain.lastQuery);
        } else {
            this.domain.listRefreshForDetail = false;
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
        if (this.domain.gridSettings == undefined || this.domain.gridSettings == null) {
            this.domain.gridSettings = {};
        }
        this.firstLoad = true;
        this.sortOptions = null;
        this.filter = null;
    }

    loadMapSource() {
        if (!this.domain.tcList) {
            this.domain.tcList = [];
        }
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.tcList.slice(),
            "paginate": false
        });
        this.domain.currentGridResults = this.mapSource.store()._array.slice();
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

    allowPrev() {
        return this.domain.currentGridResults && this.domain.currentGridResults.length > 1
            && this.domain.currentRecordIndex > 0;
    }

    allowNext() {
        return this.domain.currentGridResults && this.domain.currentGridResults.length > 1
            && this.domain.currentRecordIndex < this.domain.currentGridResults.length - 1;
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
        this.changeSelectedRow();
    }

    changeSelectedRow () {
        let dataGrid = getGridInstance(this.tcListGridContainer);
        dataGrid.selectRows(this.domain.tcSelectedRow, false).then(()=>{
            this.$timeout(()=> {
                this.scrollToSelectedListRow(dataGrid, this.domain.currentRecordIndex);
            }, 100);
        });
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
            "mode": 'multiple'
        };
        gridConfig['paging'] = {
            "enabled":  false,
            "pageSize": 7
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            e.component.beginUpdate();
            superOnContentReady( e, true );

            if (self.domain.tcList && self.domain.tcList.length > 0 && self.firstLoad) {
                self.firstLoad = false;
                if (!lodash.isEqual(self.domain.gridSettings, {})) {
                    self.domain.gridSettings.selectedRowKeys = [];
                    e.component.state(self.domain.gridSettings);
                }

                if (this.domain.allSelectedListRows.length == 0) {
                    if (this.domain.currentRecordIndex == -1) {
                        this.domain.currentRecordIndex = 0;
                    }
                    this.domain.tcSelectedRow = this.domain.currentGridResults[this.domain.currentRecordIndex];
                    this.domain.partNumberList = [];
                    this.domain.partList = [];
                    if (this.domain.tcSelectedRow) {
                        this.domain.partNumberList.push(this.domain.tcSelectedRow.ulPartNumber);
                        this.domain.partList.push({
                            "partNo":   this.domain.tcSelectedRow.ulPartNumber,
                            "ulsn":     this.domain.tcSelectedRow.ulsn,
                            "ulRev":    this.domain.tcSelectedRow.ulRev,
                            "partDesc": this.domain.tcSelectedRow.partDescription
                        });
                    }
                    this.changeSelectedRow();
                } else {
                    e.component.selectRows(this.domain.allSelectedListRows, false);
                }
            }

            self.domain.allSelectedListRows = e.component.getSelectedRowsData();

            self.mapSource.filter(self.filter ? self.filter : null);
            self.mapSource.sort(self.sortOptions ? self.sortOptions : null);
            let newFilter = e.component.getCombinedFilter();
            let newSortOptions = getAllSortOptions(e.component);

            let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);

            if (isFilterOrSortChanged) {
                self.filter = newFilter;
                self.sortOptions = newSortOptions;
                self.mapSource.filter(self.filter ? self.filter : null);
                self.mapSource.sort(self.sortOptions ? self.sortOptions : null);
                self.domain.currentGridResults = self.mapSource.store()._array.slice();

                if (self.filter || self.sortOptions) {
                    self.mapSource.load().done((items) => {
                        $log.info('My filtered datasource', items);
                        self.domain.currentGridResults = items;
                        self.setRecordAfterSortOrFilterChanged();
                    });
                } else {
                    self.setRecordAfterSortOrFilterChanged();
                }
            }
            self.domain.gridSettings = e.component.state();
            e.component.endUpdate();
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
                    e.component.selectRows(e.key, true);
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            self.domain.allSelectedListRows = e.selectedRowsData;
            if (e.selectedRowsData.length > 0) {
                self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(e.selectedRowsData[0]);
                self.domain.tcSelectedRow = self.domain.currentGridResults[self.domain.currentRecordIndex];
            } else {
                self.domain.tcSelectedRow = null;
                self.domain.currentRecordIndex = -1;
            }
        };

        gridConfig.stateStoring = initGridStateStoring( this, this.tcListGridContainer, this.tcListConfigGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, this, this.tcListGridContainer, this.tcListConfigGenericName, this.gridConfigList, this.vari[0], false, gridConfig.columns );
        };
        return gridConfig;
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentRecordIndex = this.domain.currentGridResults.indexOf(this.domain.tcSelectedRow);
        if (this.domain.currentRecordIndex == -1) {
            if (this.domain.currentGridResults.length > 0) {
                this.domain.currentRecordIndex = 0;
                this.loadChangedTcRecord();
            } else {
                this.clearGridSelection();
            }
        }
        this.changeSelectedRow();
    }

    getTcList(params, qsource) {
        if (qsource == 'QF') {
            this.domain.qfQuery = angular.copy(params);
        }
        if (qsource == 'QF' || qsource == 'QB') {
            this.clearGridSelection();
        }
        if (this.domain.externalDomain) {
            if (this.domain.externalDomain.selectedWorkOrderData) {
                let wparams = {
                    "workOrder":    this.domain.externalDomain.selectedWorkOrderData.workOrder,
                    "businessUnit": this.userData.businessUnit
                };
                this.tcListService.getTraceableConfigList(wparams).then(data => {
                    this.domain.tcSelectedRow = null;
                    this.domain.allSelectedListRows = [];
                    this.domain.currentRecordIndex = -1;
                    let message = data.message;
                    if (message) {
                        this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                        angular.element('#warningMessageTcList').modal('show');
                        this.domain.tcList = [];
                        this.loadMapSource();
                    } else {
                        this.domain.tcList = data.tcList;
                        this.domain.tcSelectedRow = null;
                        this.domain.allSelectedListRows = [];
                        this.domain.currentRecordIndex = -1;
                        this.firstLoad = true;
                        this.loadMapSource();
                    }
                });
            }
        } else {
            this.domain.lastQuery = params;
            if (params) {
                this.tcListService.queryTraceableList(params).then(data => {
                    let message = data.message;
                    if (message && !this.isMessageTypeInfo(message, data.messageType, this.messageDialogBoxService)) {
                        this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                        angular.element('#warningMessageTcList').modal('show');
                    } else {
                        this.domain.tcList = data.tcList;
                        this.domain.tcSelectedRow = null;
                        this.domain.allSelectedListRows = [];
                        this.domain.currentRecordIndex = -1;
                        this.firstLoad = true;
                        this.loadMapSource();
                    }
                });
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
                    downloadFileFromServer('POST', 'tc/getConfigurationOrHistoryReport', this.prepParamsForReport());
                }
            }
        });
        return;
    }

    // constructDownloadForm() {
    //     this.API_BASE_URL = this.dataService.API_BASE_URL;
    //     var url = this.API_BASE_URL + "tc/get" + "ConfigurationOrHistoryReport";
    //     var form = document.createElement("form");
    //     form.method = "POST";
    //     form.action = url;
    //     form.encoding = "application/x-www-form-urlencoded";

    //     this.addFieldsToDownloadForm(form);

    //     document.body.appendChild(form);

    //     return form;
    // }

    // addFieldsToDownloadForm(form) {
    //     let params = this.prepParamsForReport();

    //     Object.keys(params).forEach(function (key) {
    //         var value = params[key];

    //         var hiddenField = document.createElement("input");
    //         hiddenField.setAttribute("type", "hidden");
    //         hiddenField.setAttribute("name", key);
    //         hiddenField.setAttribute("value", value);

    //         form.appendChild(hiddenField);
    //     });
    // }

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

    massCompletionClicked() {
        let message = this.getVariMessage("CREATE_LIST_OF_TRACEABLE_CONFIGURATIONS_ELIGIBLE_FOR_COMPLETION_APPROVAL");
        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OKCANCEL).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                this.openTcCompletionApprovalModal();
            }
        });
    }

    openTcCompletionApprovalModal() {
        this.tcCompletionApprovalGridConfig = this.getTcCompletionApprovalGridConfig();

        if (!this.objectIsEmpty(this.domain.snUpperLevelFromModal)) {
            if (this.domain.tcCompletionApprovalGridData && this.domain.tcCompletionApprovalGridData.length > 0) {
                let index = this.domain.tcCompletionApprovalGridData.findIndex(row =>
                    row.ulsn == this.domain.snUpperLevelFromModal.ulsn );
                if (index > -1) {
                    if (this.domain.tcCompletionApprovalGridData[index].passFail == "FAIL") {
                        this.domain.tcCompletionApprovalGridData[index].passFail = null;
                    }
                    this.domain.tcCompletionApprovalGridData[index].deviceApproved = this.domain.snUpperLevelFromModal.deviceApproved;
                    this.domain.tcCompletionApprovalGridData[index].isConfigComplete = this.domain.snUpperLevelFromModal.isConfigComplete;
                }
                this.domain.snUpperLevelFromModal = {};
            }
        } else {
            this.getTcCompletionApprovalGridData();
        }
        angular.element('#tcCompletionApprovalModal').modal('show');
    }

    getTcCompletionApprovalGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.tcListService.getTcCompletionApprovalGridColumns(this.vari[0], this);
        gridConfig.columnAutoWidth = true;
        gridConfig.scrolling.columnRenderingMode = 'virtual';
        gridConfig.scrolling.rowRenderingMode = 'virtual';
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info("TC Mass Completeion onContentReady");
            superOnContentReady(e, true);
        };

        gridConfig.stateStoring = initGridStateStoring(this, this.tcCompletionApprovalGridContainer, this.tcCompletionApprovalGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, this, this.tcCompletionApprovalGridContainer, this.tcCompletionApprovalGridGenericName, this.gridConfigList, this.vari[0]);
        };
        return gridConfig;
    }

    getTcCompletionApprovalGridData() {
        let snUpperLevelPkList = [ ...new Set(this.domain.allSelectedListRows.map(row => row.snUpperLevelPk)) ];

        let params = {
            "businessUnit":       this.userData.businessUnit,
            "snUpperLevelPkList": snUpperLevelPkList
        };

        this.tcListService.getTcCompletionApprovalRecords(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.tcCompletionApprovalGridData = data.snUpperLevelHistList ?  data.snUpperLevelHistList : [];
            }
        });
    }

    massCompleteEnabled() {
        return this.domain.tcCompletionApprovalGridData.filter(row => row.isConfigComplete == 'F').length > 0;
    }

    massApproveEnabled() {
        return this.domain.tcCompletionApprovalGridData.filter(row => row.deviceApproved == 'F').length > 0;
    }

    massApproveClicked() {
        let message = this.getVariMessage("ALL_ELIGIBLE_TC_NOT_APPROVED_WILL_BE_APPROVED_UPON_SUCCESSFUL_VALIDATION");
        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.clearPassFailColumn();
                this.massApprove();
            }
        });
    }

    massApprove() {
        if (this.domain.tcCompletionApprovalGridData && this.domain.tcCompletionApprovalGridData.length > 0) {
            let tcToApproveList = [];
            this.domain.tcCompletionApprovalGridData.forEach(record => {
                if (record.deviceApproved != 'T') {
                    tcToApproveList.push({
                        "loginId":             this.userData.loginId,
                        "businessUnit":        this.userData.businessUnit,
                        "masterBusinessUnit":  this.userData.masterBusinessUnit,
                        "orderNum":            record.workOrder,
                        "partNumber":          record.ulPartNumber,
                        "serialNumber":        record.ulSerialNumber,
                        "dateCode":            record.ulDateCode,
                        "heatCode":            record.ulHeatCode,
                        "lotCode":             record.ulLotCode,
                        "traceCode":           record.ulTraceCode,
                        "inventoryItemNumber": record.inventoryItemNumber,
                        "checkException":      true,
                        "isSerialised":        record.ulSerialNumber ? true : false,
                        "ulsn":                record.ulsn
                    });
                }
            });
            let params = {
                "deviceApprovalListToApprove": tcToApproveList,
                "businessUnit":                this.userData.businessUnit
            };
            this.tcListService.massApproveTc(params).then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.tcApproveList && data.tcApproveList.length > 0) {
                        this.needListRefresh = true;
                        let message = this.getVariMessage("APPROVAL_FUNCTION_COMPLETE_PLEASE_REVIEW_ANY_TC_NOT_APPROVED_INDIVIDUALLY");
                        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        data.tcApproveList.forEach(record => {
                            let index = this.domain.tcCompletionApprovalGridData.findIndex(row => row.ulsn == record.ulsn);
                            if (index > -1) {
                                if (record.passed) {
                                    this.domain.tcCompletionApprovalGridData[index].passFail = "PASS";
                                    this.domain.tcCompletionApprovalGridData[index].deviceApproved = "T";
                                } else {
                                    this.domain.tcCompletionApprovalGridData[index].passFail = "FAIL";
                                }
                            }
                        });
                    }
                }
            });
        }
    }

    massCompleteClicked() {
        let message = this.getVariMessage("ALL_ELIGIBLE_TC_NOT_COMPLETE_WILL_COMPLETE_UPON_SUCCESSFUL_VALIDATION");
        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.clearPassFailColumn();
                this.massComplete();
            }
        });
    }

    massComplete() {
        if (this.domain.tcCompletionApprovalGridData && this.domain.tcCompletionApprovalGridData.length > 0) {
            let tcToCompleteList = [];
            let validationPromises = [];
            let listToComplete = this.domain.tcCompletionApprovalGridData.filter(row => row.isConfigComplete != 'T');

            this.getLowerLevelListForMassCompleteTc(listToComplete).then(() => {
                listToComplete.forEach(record => {
                    validationPromises.push(this.completeValidations(this, record, true, false).then( e => {
                        if (e) {
                            tcToCompleteList.push(record);
                        } else {
                            record.passFail = "FAIL";
                        }
                    }));
                });
                Promise.all(validationPromises).then(() => {
                    let params = {
                        "upperLevelListToComplete": tcToCompleteList,
                        "businessUnit":             this.userData.businessUnit
                    };
                    this.tcListService.massCompleteTc(params).then(data => {
                        if (data.message) {
                            this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            if (data.tcApproveList && data.tcApproveList.length > 0) {
                                this.needListRefresh = true;
                                let message = this.getVariMessage("COMPLETION_FUNCTION_COMPLETE_PLEASE_REVIEW_ANY_TC_NOT_COMPLETE_INDIVIDUALLY");
                                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                                data.tcApproveList.forEach(record => {
                                    let index = this.domain.tcCompletionApprovalGridData.findIndex(row => row.ulsn == record.ulsn);
                                    if (index > -1) {
                                        if (record.passed) {
                                            this.domain.tcCompletionApprovalGridData[index].passFail = "PASS";
                                            this.domain.tcCompletionApprovalGridData[index].isConfigComplete = "T";
                                        } else {
                                            this.domain.tcCompletionApprovalGridData[index].passFail = "FAIL";
                                        }
                                    }
                                });
                                let passedTcToCompleteList = tcToCompleteList.filter(item => (item.passFail == "PASS" && item.isConfigComplete == "T"));
                                if (passedTcToCompleteList.length > 0 && this.isTcCompleteListTraceByInventory(passedTcToCompleteList[0].snUpperLevelPk)) {
                                    this.triggerShelfLifeUpdateFromTcList(passedTcToCompleteList);
                                }
                            }
                        }
                    });
                });
            });
        }
    }

    getLowerLevelListForMassCompleteTc(listToComplete) {
        let params = {
            "ulsnList":     listToComplete.map(row => row.ulsn),
            "businessUnit": this.userData.businessUnit
        };
        return this.tcListService.getLowerLevelListByUlsnList(params).then(data =>{
            if (data.message) {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.tcDetailListForUpperLevel && data.tcDetailListForUpperLevel.length > 0) {
                this.domain.tcDetailListForUpperLevel = data.tcDetailListForUpperLevel;
            }
        });
    }

    getTcLowerLevelListForUpperLevel(ulsn) {
        let index = this.domain.tcDetailListForUpperLevel.findIndex(row => row.snUpperLevel.ulsn == ulsn);
        if (index > -1) {
            return this.domain.tcDetailListForUpperLevel[index].lowerConfigurationList ? this.domain.tcDetailListForUpperLevel[index].lowerConfigurationList : [];
        } else {
            return [];
        }
    }

    clearPassFailColumn() {
        this.domain.tcCompletionApprovalGridData.forEach(record => {
            record.passFail = null;
        });
    }

    tcCompletionApprovalModalOkClicked() {
        if (this.needListRefresh) {
            this.needListRefresh = false;
            this.getTcList(this.domain.lastQuery);
        }
    }

    disableMassCompletion() {
        return (this.isScreenViewOnly || this.isNullOrUndefined(this.domain.allSelectedListRows) || this.domain.allSelectedListRows.length == 0
            || !this.enableMassCompletionBasedOnPartNumAndTraceByInventory()
            || this.isDisabledFromSFE());
    }

    enableMassCompletionBasedOnPartNumAndTraceByInventory() {
        let partNumberAndTraceByInventory = this.getPartNumberAndTraceByInventorySetFromSelectedUpperLevels();
        let partNumberSet = partNumberAndTraceByInventory.partNumberSet;
        let traceByInventorySet = partNumberAndTraceByInventory.traceByInventorySet;
        return this.isMixedPartAndAllNotTraceByInventory(partNumberSet, traceByInventorySet);
    }

    getPartNumberAndTraceByInventorySetFromSelectedUpperLevels() {
        let partNumberSet = new Set();
        let traceByInventorySet = new Set();
        if (!this.isNullOrUndefined(this.domain.allSelectedListRows)) {
            this.domain.allSelectedListRows.forEach(item => {
                partNumberSet.add(item.ulPartNumber);
                traceByInventorySet.add(item.traceByInventoryItemNumber ? item.traceByInventoryItemNumber : "F");
            });
        }
        return {
            "partNumberSet":       partNumberSet,
            "traceByInventorySet": traceByInventorySet
        };
    }

    isMixedPartAndAllNotTraceByInventory(partNumberSet, traceByInventorySet) {
        let hasFalseTraceByInv = traceByInventorySet.has("F");
        return partNumberSet.size == 1 || (partNumberSet.size > 1 && traceByInventorySet.size == 1 && hasFalseTraceByInv);
    }

    isTcCompleteListTraceByInventory(snUpperLevelPk) {
        let traceByInventory = false;
        this.domain.allSelectedListRows.forEach(item => {
            if (item.snUpperLevelPk == snUpperLevelPk) {
                traceByInventory = item.traceByInventoryItemNumber == "T";
            }
        });
        return traceByInventory;
    }

    openAssetNumberFindForm() {
        let gtData = {
            "gtype":     this.imSetup.gtype,
            "stockRoom": this.imSetup.stockRoom,
            "readOnly":  false
        };
        this.findFormLoaded.assetNumber = true;
        this.$timeout(() => {
            openAssetNumberFindForm(this, false, gtData);
            angular.element('#assetNumberQuery').modal('show');
            // angular.element('#assetNumberQuery').on('hide.bs.modal', () => {
            //     angular.element('#assetNumberQuery').on('hide.bs.modal', () => {
            //     });
            // });
        }, 0);
    }

    assetNumberFindFormGridClickOK(selectedRows) {
        if (selectedRows && selectedRows[0].toolNum) {
            this.shelfLifeUpdateModalData.toolNum = selectedRows[0].toolNum;
        }
        angular.element('#assetNumberQuery').modal('hide');
    }

    isDisabledFromSFE() {
        return (this.domain.isShopFloorTc && lodash.get(this, 'domain.externalDomain.sfeViewOnly', true));
    }

    clearGridSelection() {
        this.domain.tcSelectedRow = null;
        this.domain.currentRecordIndex = -1;
        this.domain.allSelectedListRows = [];
        let dataGrid = getGridInstance(this.tcListGridContainer);
        let keys = dataGrid.getSelectedRowKeys();
        dataGrid.deselectRows(keys);
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                this.goingToStateWithoutSaving = super.getGoingToState();
                this.goingToStateParam = super.getGoingToStateParams();
                if (event && this.domain.isShopFloorTc && 
                !this.alreadyWarnedForClockOn && 
                (this.goingToStateWithoutSaving.includes("app.shopfloorexecution.sfetraceableconfiguration"))) {
                    runClockOn( this.userData.loginId, this.domain.externalDomain, this).then( result => {
                        this.alreadyWarnedForClockOn = true
                        if ( result.clockedOn ) {
                            this.getClockState();
                        }
                        this.$timeout(() => {
                            this.$state.go(this.goingToStateWithoutSaving, this.goingToStateParam);
                        }, 100);
                    });
                    event.preventDefault();
                    break;
                } else {
                    super.cleanup();
                    doLogout = false;
                }
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                super.cleanup();
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default TcListController;
