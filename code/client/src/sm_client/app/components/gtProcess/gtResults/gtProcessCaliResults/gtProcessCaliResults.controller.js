// LINT_TAG BB40542B7939795AC8B8F041FEF35B934F8384680179819C9B7636F6AD080601
'use strict';
import $log from 'hlog';
import GtResultController from '../gtResults.controller'
import GridController, { gridDoubleClick } from '../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    activatePivotGrid,
    updatePivotGridConfig
} from '../../../grid/grid.controller';

class GtProcessCaliResultsController extends GtResultController {
    constructor(gtProcessCaliResultsService, dataService, $state, gtprocessdomain, $stateParams, $q, $scope, $location, $timeout, gtprocessservice) {
        super("gtProcessCaliResults",  dataService, $state, gtprocessdomain, $stateParams, $q, $scope,$timeout, gtprocessservice)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        // this.fromState = $stateParams.fromState;
        // this.nonTraceableResultService = nonTraceableResultService;
        // this.parentScope = $scope.$parent.$parent.vm;
        // this.receivingInspectionService = receivingInspectionService;
        // this.messageDialogBoxService = messageDialogBoxService;
        // this.RINonTraceableResultGridContainer = this.enums.RI_NON_TRACEABLE_RESULT_LIST_GRID_CONTAINER;
        // this.RINonTraceableResultGenericName = this.enums.RI_NON_TRACEABLE_RESULT_LIST_GENERIC_NAME;
        // let self = this;

        // this.getAttachmentSettings();
        // this.quantities = {};
        // this.previousQuantity = {};
        // $scope.$on('RECEIVING_INSPECTION_RECORD_CHANGED', () => {
        //     if (this.isTraceControlled()) {
        //         this.$state.go('app.receivinginspection.traceableresult');
        //     }
        // });
        // this.loadGridData();
        this.defaultUiFields();
    }

    // loadGridData() {
    //     this.domain.RINonTraceableResultData = this.domain.modifiedRiIdentRec ? (this.domain.modifiedRiIdentRec.linkedNcRecords ? this.domain.modifiedRiIdentRec.linkedNcRecords : []) : [];
    //     this.mapSource = new DevExpress.data.DataSource({
    //         store: this.domain.RINonTraceableResultData,
    //         paginate: false
    //     });
    //     this.RINonTraceableResultGridConfig = this.getListGridConfig(this);
    // }

    // getListGridConfig(self) {
    //     let gridConfig = new GridController().getGridDefaultConfig();
    //     gridConfig.columns = self.nonTraceableResultService.getListGridColumns(this.vari[0]);
    //     gridConfig.columnAutoWidth = true;
    //     gridConfig.wordWrapEnabled = true;
    //     gridConfig.export = {
    //         enabled: true
    //     };
    //     gridConfig.scrolling = {
    //         mode: 'infinite'
    //     };
    //     gridConfig.height = 300;
    //     gridConfig.bindingOptions = {
    //         dataSource: 'vm.results'
    //     };
    //     let superOnContentReady = gridConfig.onContentReady;
    //     gridConfig.onContentReady = (e) => {
    //         $log.info('onContentReady');
    //         superOnContentReady(e);
    //         let dataGrid = getGridInstance(self.RINonTraceableResultGridContainer);

    //         if (this.domain.RINonTraceableResultData.length > 0) {
    //             let filter = dataGrid.getCombinedFilter();
    //             $log.info('filter', filter);
    //             let sortOptions = dataGrid.getDataSource().sort();

    //             let lastSelectedRow = self.domain.currentRINonTraceableResultRecord;
    //             let keys = dataGrid.getSelectedRowKeys();
    //             if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
    //                 e.component.selectRowsByIndexes(0);
    //                 self.receivingInspectionNonTraceableResultRowData = e.component.getSelectedRowsData(0)[0];
    //                 if (self.receivingInspectionNonTraceableResultRowData) {
    //                     this.domain.currentRINonTraceableResultRecord = self.receivingInspectionNonTraceableResultRowData
    //                 }
    //             } else if (lastSelectedRow) {
    //                 this.changeSelectedRow();
    //             }

    //             self.mapSource.filter(filter ? filter : null);
    //             self.mapSource.sort(sortOptions ? sortOptions : null);

    //             self.domain.currentRINonTraceableResultResults = self.mapSource.store()._array;

    //             if (filter || sortOptions) {
    //                 self.mapSource.load()
    //                     .done(function (items) {
    //                         $log.info('My filtered datasource', items);
    //                         self.domain.currentRINonTraceableResultResults = items;
    //                         if (!self.domain.firstRINonTraceableResultLoad) {
    //                             self.domain.currentRINonTraceableResultIndex = 0;
    //                             self.setRecord(self.domain.currentRINonTraceableResultResults[self.domain.currentRINonTraceableResultIndex]);
    //                             self.changeSelectedRow();
    //                         } else {
    //                             self.domain.firstRINonTraceableResultLoad = false;
    //                         }
    //                     });
    //             }
    //         }
    //     };
    //     gridConfig.stateStoring = initGridStateStoring(self, self.RINonTraceableResultGridContainer, self.RINonTraceableResultGenericName);
    //     gridConfig.onToolbarPreparing = (e) => {
    //         getToolBarConfig(e, self, self.RINonTraceableResultGridContainer, self.RINonTraceableResultGenericName, self.gridConfigList, self.vari[0]);
    //     };
    //     gridConfig.onRowClick = (e) => {
    //         if(gridDoubleClick(e)) {
    //             let rowData = e.data;
    //             if(rowData && rowData.ncsn) {
    //                 this.$state.go("app.nonconformance.ncidentification", {ncsn : rowData.ncsn});
    //             }
    //         } else {
    //             this.domain.currentRINonTraceableResultRecord = e.data
    //             this.domain.currentRINonTraceableResultIndex = this.domain.RINonTraceableResultData.indexOf(e.data);
    //             this.changeSelectedRow();
    //         }

    //     };

    //     return gridConfig;
    // }

    // getUILayoutView() {
    //     return [this.inspectedQuantityView, this.quantityView, this.criticalView];
    // }


    defaultUiFields() {
        this.generalFields = [{
                "id": "startDate",
                "elementType": "date",
                "displayLabelID": "DATE_STARTED",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "currentCalibRec",
                "bindValue": "startDate",
            },
            {
                "id": "supplier",
                "elementType": "input",
                "displayLabelID": "SUPPLIER",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "currentCalibRec",
                "bindValue": "supplier",
                "ngBlurEventName": "",
                "defaultValue": 0
            },
            {
                "id": "siteCode",
                "elementType": "input",
                "displayLabelID": "SITE_CODE",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "currentCalibRec",
                "bindValue": "siteCode",
                "defaultValue": 0
            },
            {
                "id": "cirtificateNumber",
                "elementType": "input",
                "displayLabelID": "CIRTIFICATE_NUMBER",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "currentCalibRec",
                "bindValue": "cirtificateNumber",
            },
            {
                "id": "completeDate",
                "elementType": "date",
                "displayLabelID": "DATE_CALIBRATION_COMPLETED",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "currentCalibRec",
                "bindValue": "completeDate",
                "ngBlurEventName": "",
            },
            {
                "id": "endLogin",
                "elementType": "input",
                "displayLabelID": "COMPLETED_BY",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "currentCalibRec",
                "bindValue": "endLogin",
            },
            {
                "id": "calDueDate",
                "elementType": "date",
                "displayLabelID": "DATE_CURRENT_CALIBRATION_DUE",
                "isVisible": true,
                "isReadOnly": false,
                "dataSourceName": "currentCalibRec",
                "bindValue": "calDueDate",
            },
            {
                "id": "frequency",
                "elementType": "number",
                "displayLabelID": "FREQUENCY",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "currentCalibRec",
                "bindValue": "frequency",
                "ngBlurEventName": "",
            },
            {
                "id": "frequencyType",
                "elementType": "input",
                "displayLabelID": "FREQUENCY_TYPE",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "currentCalibRec",
                "bindValue": "frequencyType",
            },
            {
                "id": "nextCalDate",
                "elementType": "date",
                "displayLabelID": "NEXT_CALIBRATION_DATE",
                "isVisible": true,
                "isReadOnly": false,
                "dataSourceName": "currentCalibRec",
                "bindValue": "nextCalDate",
            },
            {
                "id": "passOrFail",
                "elementType": "input",
                "displayLabelID": "PASS_OR_FAIL",
                "isVisible": true,
                "isReadOnly": false,
                "dataSourceName": "currentCalibRec",
                "bindValue": "passOrFail",
                "ngBlurEventName": "",
            },
            {
                "id": "ncNumber",
                "elementType": "input",
                "displayLabelID": "NCR_QUANTITY_NEW",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "currentCalibRec",
                "bindValue": "ncNumber",
            },
            {
                "id": "ncStatus",
                "elementType": "input",
                "displayLabelID": "SCRAPPED",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "currentCalibRec",
                "bindValue": "ncStatus",
            },
            {
                "id": "startedBy",
                "elementType": "input",
                "displayLabelID": "STARTED_BY",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "currentCalibRec",
                "bindValue": "startedBy",
                "ngBlurEventName": "",
            },
            {
                "id": "whoModified",
                "elementType": "input",
                "displayLabelID": "REVISED_BY",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "currentCalibRec",
                "bindValue": "whoModified",
            },
            {
                "id": "dateModified",
                "elementType": "input",
                "displayLabelID": "DATE_MODIFIED",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "currentCalibRec",
                "bindValue": "dateModified",
            },
            {
                "id": "calibrationCost",
                "elementType": "number",
                "displayLabelID": "CALIBRATION_COST",
                "isVisible": true,
                "isReadOnly": false,
                "dataSourceName": "currentCalibRec",
                "bindValue": "calibrationCost",
                "ngBlurEventName": "",

            },
            {
                "id": "toolStatus",
                "elementType": "dropdownInputCombo",
                "displayLabelID": "TOOL_STATAUS",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "currentCalibRec",
                "bindValue": "toolStatus",
            },
            {
                "id": "locationCode",
                "elementType": "searchableinput",
                "displayLabelID": "LOCATION_CODE",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "currentCalibRec",
                "bindValue": "locationCode",
                "defaultValue": 0
            },
        ];
    }





}

export default GtProcessCaliResultsController;
