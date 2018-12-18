// LINT_TAG 96BC12E1F8FE81E0A6997A4F29806D80B5AEBC7B82F687BA183ACDE8A2ACBDB0
'use strict';
import $log from 'hlog';
import RIResultController from '../RIResult.controller'
import GridController from '../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    activatePivotGrid,
    updatePivotGridConfig
} from '../../../grid/grid.controller';

class NonTraceableResultController extends RIResultController {
    constructor(nonTraceableResultService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $location, $timeout, receivingInspectionService, messageDialogBoxService) {
        super("nonTraceableResultRI",nonTraceableResultService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope,$timeout, messageDialogBoxService, receivingInspectionService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.nonTraceableResultService = nonTraceableResultService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.receivingInspectionService = receivingInspectionService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.RINonTraceableResultGridContainer = this.enums.RI_NON_TRACEABLE_RESULT_LIST_GRID_CONTAINER;
        this.RINonTraceableResultGenericName = this.enums.RI_NON_TRACEABLE_RESULT_LIST_GENERIC_NAME;
        let self = this;

        this.getAttachmentSettings();
        this.quantities = {};
        $scope.$on('RECEIVING_INSPECTION_RECORD_CHANGED', function (event, arg) {
        });
        this.mapSource = new DevExpress.data.DataSource({
            store: this.domain.RINonTraceableResultData.slice(),
            paginate: false
        });
        this.RINonTraceableResultGridConfig = this.getListGridConfig(this);
    }

    loadGridData() {
        this.domain.RINonTraceableResultData = [];
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.RINonTraceableResultGridContainer);
        dataGrid.selectRows(this.domain.currentRINonTraceableResultRecord, false);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.nonTraceableResultService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            enabled: true
        };
        gridConfig.scrolling = {
            mode: 'infinite'
        };
        gridConfig.height = 300;
        gridConfig.bindingOptions = {
            dataSource: 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.RINonTraceableResultGridContainer);

            if (this.domain.RINonTraceableResultData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentRINonTraceableResultRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.receivingInspectionNonTraceableResultRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.receivingInspectionNonTraceableResultRowData) {
                        this.domain.currentRINonTraceableResultRecord = self.receivingInspectionNonTraceableResultRowData
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentRINonTraceableResultResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentRINonTraceableResultResults = items;
                            if (!self.domain.firstRINonTraceableResultLoad) {
                                self.domain.currentRINonTraceableResultIndex = 0;
                                self.setRecord(self.domain.currentRINonTraceableResultResults[self.domain.currentRINonTraceableResultIndex]);
                                self.changeSelectedRow();
                            } else {
                                self.domain.firstRINonTraceableResultLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.RINonTraceableResultGridContainer, self.RINonTraceableResultGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.RINonTraceableResultGridContainer, self.RINonTraceableResultGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            this.domain.currentRINonTraceableResultRecord = e.data
            this.domain.currentRINonTraceableResultIndex = this.domain.RINonTraceableResultData.indexOf(e.data);
            this.changeSelectedRow();
        };

        return gridConfig;
    }

    getUILayoutView() {
        return [this.inspectedQuantityView, this.quantityView, this.criticalView];
    }

    defaultUiFields() {
        this.inspectedQuantityView = [{
                "id": "lotQty",
                "elementType": "number",
                "displayLabelID": "INSPECTED",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
                "bindValue": "lotQty",
            },
        ];
        this.quantityView = [{
                "id": "qtyOpen",
                "elementType": "number",
                "displayLabelID": "OPEN",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
                "bindValue": "qtyOpen",
            },
            {
                "id": "qtyOpenChanged",
                "elementType": "number",
                "displayLabelID": "OPEN_QUANTITY_CHANGED",
                "isVisible": true,
                "isReadOnly": this.fieldReadOnly,
                "dataSourceName": "quantities",
                "bindValue": "qtyOpenChanged",
                "ngBlurEventName": "updateNewOpenQuantity",
                "defaultValue": 0
            },
            {
                "id": "qtyOpenNew",
                "elementType": "number",
                "displayLabelID": "OPEN_QUANTITY_NEW",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "quantities",
                "bindValue": "qtyOpenNew",
                "defaultValue": 0
            },
            {
                "id": "qtyAccepted",
                "elementType": "number",
                "displayLabelID": "ACCEPTED",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
                "bindValue": "qtyAccepted",
            },
            {
                "id": "qtyAcceptedChanged",
                "elementType": "number",
                "displayLabelID": "ACCEPTED_QUANTITY_CHANGED",
                "isVisible": true,
                "isReadOnly": this.fieldReadOnly,
                "dataSourceName": "quantities",
                "bindValue": "qtyAcceptedChanged",
                "ngBlurEventName": "updateNewAcceptedQuantity",
                "defaultValue": 0
            },
            {
                "id": "qtyAcceptedNew",
                "elementType": "number",
                "displayLabelID": "ACCEPTED_QUANTITY_NEW",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "quantities",
                "bindValue": "qtyAcceptedNew",
                "defaultValue": 0
            },
            {
                "id": "qtyRejected",
                "elementType": "number",
                "displayLabelID": "RTV",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
                "bindValue": "qtyRejected",
            },
            {
                "id": "qtyRejectedChanged",
                "elementType": "number",
                "displayLabelID": "RTV_QUANTITY_CHANGED",
                "isVisible": true,
                "isReadOnly": this.fieldReadOnly || this.domain.riPwAdmin.allowRtv != 'T',
                "dataSourceName": "quantities",
                "bindValue": "qtyRejectedChanged",
                "ngBlurEventName": "updateNewRejectedQuantity",
                "defaultValue": 0
            },
            {
                "id": "qtyRejectedNew",
                "elementType": "number",
                "displayLabelID": "RTV_QUANTITY_NEW",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "quantities",
                "bindValue": "qtyRejectedNew",
                "defaultValue": 0
            },
            {
                "id": "qtyMrb",
                "elementType": "number",
                "displayLabelID": "NCR",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
                "bindValue": "qtyMrb",
            },
            {
                "id": "qtyMrbChanged",
                "elementType": "number",
                "displayLabelID": "NCR_QUANTITY_CHANGED",
                "isVisible": true,
                "isReadOnly": this.fieldReadOnly || this.domain.riPwAdmin.allowNcr != 'T',
                "dataSourceName": "quantities",
                "bindValue": "qtyMrbChanged",
                "ngBlurEventName": "updateNewMrbQuantity",
                "defaultValue": 0
            },
            {
                "id": "qtyMrbNew",
                "elementType": "number",
                "displayLabelID": "NCR_QUANTITY_NEW",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "quantities",
                "bindValue": "qtyMrbNew",
                "defaultValue": 0
            },
            {
                "id": "qtyScrap",
                "elementType": "number",
                "displayLabelID": "SCRAPPED",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
                "bindValue": "qtyScrap",
            },
            {
                "id": "qtyScrapChanged",
                "elementType": "number",
                "displayLabelID": "SCRAPPED_QUANTITY_CHANGED",
                "isVisible": true,
                "isReadOnly": this.fieldReadOnly || this.domain.riPwAdmin.allowScrap != 'T',
                "dataSourceName": "quantities",
                "bindValue": "qtyScrapChanged",
                "ngBlurEventName": "updateNewScrapQuantity",
                "defaultValue": 0
            },
            {
                "id": "qtyScrapNew",
                "elementType": "number",
                "displayLabelID": "SCRAPPED_QUANTITY_NEW",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "quantities",
                "bindValue": "qtyScrapNew",
                "defaultValue": 0
            },
            {
                "id": "qtyDestroyed",
                "elementType": "number",
                "displayLabelID": "DESTROYED_IN_TEST",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
                "bindValue": "qtyDestroyed",
            },
            {
                "id": "qtyDestroyedChanged",
                "elementType": "number",
                "displayLabelID": "DESTROYED_IN_TEST_QUANTITY_CHANGED",
                "isVisible": true,
                "isReadOnly": this.fieldReadOnly || this.domain.riPwAdmin.allowDestroy != 'T',
                "dataSourceName": "quantities",
                "bindValue": "qtyDestroyedChanged",
                "ngBlurEventName": "updateNewDestroyedQuantity",
                "defaultValue": 0
            },
            {
                "id": "qtyDestroyedNew",
                "elementType": "number",
                "displayLabelID": "DESTROYED_IN_TEST_QUANTITY_NEW",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "quantities",
                "bindValue": "qtyDestroyedNew",
                "defaultValue": 0
            },
            {
                "id": "qtyStocked",
                "elementType": "number",
                "displayLabelID": "STOCKED",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
                "bindValue": "qtyStocked",
                "defaultValue": 0
            },
        ];
        this.criticalView = [{
                "id": "dateInsp",
                "elementType": "date",
                "displayLabelID": "DATE_INSP_STARTED",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
                "bindValue": "dateInsp"
            }, {
                "id": "dateCompleted",
                "elementType": "date",
                "displayLabelID": "DATE_INSP_COMPLETE",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
                "bindValue": "dateCompleted"
            }, {
                "id": "inspBy",
                "elementType": "input",
                "displayLabelID": "INSPECTED_BY",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
                "bindValue": "inspBy",
                "isDrilldown": true,
                "drilldownClickEventName": "drilldownInspectedBy"
            }, {
                "id": "country",
                "elementType": "input",
                "displayLabelID": "COUNTRY_OF_ORIGIN",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
                "bindValue": "country"
            }, {
                "id": "countryOfMelt",
                "elementType": "input",
                "displayLabelID": "COUNTRY_OF_MELT",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
                "bindValue": "countryOfMelt"
            }, {
                "id": "additionalChanges",
                "elementType": "input",
                "displayLabelID": "ADDITIONAL_CHANGES",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
                "bindValue": "additionalChanges"
            },
        ];
    }

    // change events for quantity view

    updateNewOpenQuantity() {
    // TODO: 
    }

    updateNewAcceptedQuantity() {
    // TODO: 
    }

    updateNewRejectedQuantity() {
    // TODO: 
    }

    updateNewMrbQuantity() {
    // TODO: 
    }

    updateNewScrapQuantity() {
    // TODO: 
    }

    updateNewDestroyedQuantity() {
    // TODO: 
    }

    updateNewQuantity(current, change, newQty) {
        // TODO: 
        if (!Number.isInteger(this.quantities[change])) {
            this.quantities[change] = 0;
            this.quantities[newQty] = 0;
        } else if ((this.domain.modifiedRiIdentRec.riRecord[current] + this.quantities[change]) < 0) {
            this.showWarningMessages(NEW_LESS_THEN_ZERO);
            this.quantities[change] = 0;
        } else if (this.currentSetQuantity() <= this.domain.modifiedRiIdentRec.riRecord.lotQty) {
            this.quantities[newQty] = parseInt(this.quantities[change]) + parseInt(this.domain.modifiedRiIdentRec.riRecord[current]);
        } else {
            this.showWarningMessages(NEW_GREATER_THAN_OPEN);
            this.quantities[change] = 0;
        }
        this.calculateOpenQuantity();
        this.domain.setFlagChange(true);
        this.setHasChanged();
    }

    currentSetQuantity() {
        // TODO:
        return (parseInt(this.domain.modifiedRiIdentRec.riRecord.qtyOpen)
            + parseInt(this.quantities.qtyOpenChanged)
            + parseInt(this.domain.modifiedRiIdentRec.riRecord.qtyAccepted)
            + parseInt(this.quantities.qtyAcceptedChanged)
            + parseInt(this.domain.modifiedRiIdentRec.riRecord.qtyRejected)
            + parseInt(this.quantities.qtyRejectedChanged)
            + parseInt(this.domain.modifiedRiIdentRec.riRecord.qtyMrb)
            + parseInt(this.quantities.qtyMrbChanged)
            + parseInt(this.domain.modifiedRiIdentRec.riRecord.qtyScrap)
            + parseInt(this.quantities.qtyScrapChanged)
            + parseInt(this.domain.modifiedRiIdentRec.riRecord.qtyDestroyed)
            + parseInt(this.quantities.qtyDestroyedChanged)
            + parseInt(this.domain.modifiedRiIdentRec.riRecord.qtyStocked));
    }

    calculateOpenQuantity() {
        // TODO:
        let totRem = this.currentSetQuantity();
        this.quantities.openQuantity = this.getNum(this.domain.inspectDetails.ipRec.lotQty) - totRem;
    }

}

export default NonTraceableResultController;
