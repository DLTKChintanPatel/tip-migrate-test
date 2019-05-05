// LINT_TAG 314BC9067303B1ED0CE32C7E9BD4C0183852B234526CC3D942EF5C6DA76D0793
'use strict';
import $log from 'hlog';
import OperationCodeController from '../operationCode.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

class OperationCodeListController extends OperationCodeController {
    constructor(operationCodeListService, dataService, $state, operationcodedomain, $stateParams, $q, $scope, $location, $timeout, operationCodeQueryService) {
        super('operationCodeList', dataService, operationcodedomain, operationCodeListService, $state, $stateParams, $q, $scope, $timeout, $location);
        super.activate();
        this.parentScope = $scope.$parent.$parent.vm;
        this.operationCodeListService = operationCodeListService;
        this.domain = operationcodedomain;
        this.operationCodeQueryService = operationCodeQueryService;
        this.qyeryButton = false;
        this.scope = $scope;
        this.timeout = $timeout;
        this.operationCodeListGridContainer = this.enums.OPERATION_CODE_LIST_GRID_CONTAINER;
        this.operationCodeListGenericName = this.enums.OPERATION_CODE_LIST_GENERIC_NAME;
        this.operationCodeListGridCanEdit = false;
        this.operationCodeListGridData = [];
        this.warningMessage = "";
        this.domain.createNewDisable = true;
        this.loadData();
        let self1 = this;
        $scope.$on('LANGUAGE_READY', function (event, arg) {
            self1.vari = self.dataService.returnLanguage();
        });
        $scope.$on('OPERATION_RECORD_CHANGED', function (event, arg) {
            self1.changeSelectedRow();
        });

        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.operationCodeGridData,
            "paginate": false
        });
    }

    loadData() {
        if (this.domain.operationCodeGridData) {
            if (this.$state.current.name.includes("app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode")) {
                this.initializeVariables();
                this.performQuery();
            }
            this.timeout(() => {
                this.operationCodeListGridData = this.domain.operationCodeGridData;
            }, 500);
        } else {
            this.operationCodeListGridData = [];
        }

        this.operationCodeListGridConfig = this.listGetGridConfig(this);
    }

    initializeVariables() {
        this.operationMethodList = {
            "":  this.vari[0].BLANK,
            "I": this.vari[0].IN_PROCESS_INSPECTION,
            "S": this.vari[0].SIMPLE_TEST_INSPECTION,
            "N": this.vari[0].NORMAL_MANUFACTURING,
        };
        this.reqSfeWitnessList = [ '', 'N', 'M', 'P' ];
        this.launchExternalType = "";
        this.activeRecords = true;
        this.appliesToIp = undefined;
        this.appliesToNc = undefined;
        this.appliesToRouting = undefined;
        this.appliesToSpc = undefined;
        this.useAsDevhistRec = undefined;
        this.opControlFromHost = undefined;
        this.opControlInspection = undefined;
        this.opControlManufacturing = undefined;
        this.opControlOsp = undefined;
        this.reworkStep = undefined;
        this.customDataCaptureEnabled = undefined;
        this.operationCode = "";
        this.operationDesc = "";
        this.routeCode = "";
        this.useForFaiProcessing = undefined;
        this.segmentType = "";
        this.segmentName = "";
        this.domain.deleteDisable = true;
        this.domain.createNewDisable = true;
    }

    performQuery() {
        let params = {
            "operationCode":            this.operationCode ? this.operationCode.toUpperCase() : "",
            "operationDesc":            this.operationDesc,
            "rStatus":                  this.activeRecords == true ? 'A' : (this.activeRecords == false ? 'I' : this.activeRecords),
            "appliesToIp":              this.appliesToIp == true ? 'T' : (this.appliesToIp == false ? 'F' : this.appliesToIp),
            "appliesToRouting":         this.appliesToRouting == true ? 'T' : (this.appliesToRouting == false ? 'F' : this.appliesToRouting),
            "customDataCaptureEnabled": this.customDataCaptureEnabled == true ? 'T' : (this.customDataCaptureEnabled == false ? 'F' : this.customDataCaptureEnabled),
            "segmentType":              this.segmentType ? this.segmentType.id : "",
            "segmentName":              this.segmentName,
            "appliesToNc":              this.appliesToNc == true ? 'T' : (this.appliesToNc == false ? 'F' : this.appliesToNc),
            "appliesToSpc":             this.appliesToSpc == true ? 'T' : (this.appliesToSpc == false ? 'F' : this.appliesToSpc),
            "businessUnit":             this.userData.businessUnit,
            "useAsDevhistRec":          this.useAsDevhistRec == true ? 'T' : (this.useAsDevhistRec == false ? 'F' : this.useAsDevhistRec),
            "routeCode":                this.routeCode,
            "launchExternalType":       this.launchExternalType,
            "opControlFromHost":        this.opControlFromHost == true ? 'T' : (this.opControlFromHost == false ? 'F' : this.opControlFromHost),
            "opControlInspection":      this.opControlInspection == true ? 'T' : (this.opControlInspection == false ? 'F' : this.opControlInspection),
            "opControlManufacturing":   this.opControlManufacturing == true ? 'T' : (this.opControlManufacturing == false ? 'F' : this.opControlManufacturing),
            "opControlOsp":             this.opControlOsp == true ? 'T' : (this.opControlOsp == false ? 'F' : this.opControlOsp),
            "reworkStep":               this.reworkStep == true ? 'T' : (this.reworkStep == false ? 'F' : this.reworkStep),
            "useForFaiProcessing":      this.useForFaiProcessing == true ? 'T' : (this.useForFaiProcessing == false ? 'F' : this.useForFaiProcessing),
            "reqSfeWitness":            this.reqSfeWitness
        };
        this.operationCodeQueryService.getOperationCodeQueryResult(params).then(data => {
            if (data.message) {
                this.warningMessage = data.message;
                angular.element("#operationCodeQueryWarningModal").modal("show");
            } else {
                if (data.operationCodeList) {
                    this.domain.operationCodeGridData = data.operationCodeList;
                } else {
                    this.domain.operationCodeGridData = [];
                }
                this.domain.firstLoad = true;
                this.domain.currentSelectedOperationRecord = {};
            }
        });
    }

    listGetGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.operationCodeListService.getListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['export'] = {
            "enabled": true
        };
        gridConfig['scrolling'] = {
            "mode": 'virtual'
        };
        gridConfig['height'] = 500;
        gridConfig['bindingOptions'] = {
            "dataSource": 'vm.results',
        };
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.operationCodeListGridContainer);

            if (this.domain.operationCodeGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = self.domain.currentSelectedOperationRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.operationCodeRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.operationCodeRowData) {
                        this.domain.currentSelectedOperationRecord = self.operationCodeRowData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentOperationCodeGridResults = self.mapSource.store()._array;

                let self_ = this;
                if (filter || sortOptions) {
                    self_.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self_.domain.currentOperationCodeGridResults = items;
                            if (!self_.domain.firstLoad) {
                                self_.domain.currentRecordIndex = 0;
                                self_.setRecord((self.domain.currentOperationCodeGridResults[self_.domain.currentRecordIndex]), self.parentScope);
                                self_.changeSelectedRow();
                            } else {
                                self_.domain.firstLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
            if (this.domain.currentSelectedOperationRecord.planNumber != null) {
                this.domain.createNewDisable = true;
                this.domain.deleteDisable = true;
            } else {
                this.domain.createNewDisable = false;
                this.domain.deleteDisable = false;
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (gridDoubleClick(e)) {
                if (this.$state.current.name.includes("app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode")) {
                    this.$state.go("app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodedetails");
                } else {
                    this.$state.go("app.operationcode.operationcodedetails");
                }
            } else {
                this.domain.currentSelectedOperationRecord = e.data;
                this.domain.currentRecordIndex = this.domain.currentOperationCodeGridResults.indexOf(e.data);
            }
        };
        gridConfig['stateStoring'] = initGridStateStoring(self, self.operationCodeListGridContainer, self.operationCodeListGenericName);
        gridConfig['onToolbarPreparing'] = (e) => {
            getToolBarConfig(e, self, self.operationCodeListGridContainer, self.operationCodeListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton);
        };
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.operationCodeListGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedOperationRecord, false);
    }
}

export default OperationCodeListController;
