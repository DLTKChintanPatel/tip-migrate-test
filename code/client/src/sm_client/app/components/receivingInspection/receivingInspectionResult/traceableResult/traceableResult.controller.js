// LINT_TAG 9CCF5F867478AF7A5235797484DFBBD9EBCBE565C690BF1BB1CDD379872691E8
'use strict';
import $log from 'hlog';
import RIResultController from '../RIResult.controller';
import GridController from '../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    activatePivotGrid,
    updatePivotGridConfig
} from '../../../grid/grid.controller';

class TraceableResultController extends RIResultController {
    constructor(traceableResultService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $location, $timeout, receivingInspectionService, messageDialogBoxService) {
        super("traceableResultRI", traceableResultService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService, receivingInspectionService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.traceableResultService = traceableResultService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.receivingInspectionService = receivingInspectionService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.RITraceableResultGridContainer = this.enums.RI_TRACEABLE_RESULT_LIST_GRID_CONTAINER;
        this.RITraceableResultGenericName = this.enums.RI_TRACEABLE_RESULT_LIST_GENERIC_NAME;

        let self = this;
        this.getAttachmentSettings();
        $scope.$on('RECEIVING_INSPECTION_RECORD_CHANGED', function (event, arg) {
        });
        this.RITraceableResultGridConfig = this.getListGridConfig(this);
    }

    loadGridData() {
        this.domain.RITraceableResultData = this.domain.modifiedRiIdentRec ? this.domain.modifiedRiIdentRec.transactList : [];
        this.RITraceableResultGridConfig = this.getListGridConfig(this);
        this.mapSource = new DevExpress.data.DataSource({
            store: this.domain.RITraceableResultData.slice(),
            paginate: false
        });
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.RITraceableResultGridContainer);
        dataGrid.selectRows(this.domain.currentRITraceableResultRecord, false);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.traceableResultService.getListGridColumns(this.vari[0]);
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
            let dataGrid = getGridInstance(self.RITraceableResultGridContainer);

            if (this.domain.RITraceableResultData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentRITraceableResultRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.receivingInspectionTraceableResultRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.receivingInspectionTraceableResultRowData) {
                        this.domain.currentRITraceableResultRecord = self.receivingInspectionTraceableResultRowData
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentRITraceableResultResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentRITraceableResultResults = items;
                            if (!self.domain.firstRITraceableResultLoad) {
                                self.domain.currentRITraceableResultIndex = 0;
                                self.setRecord(self.domain.currentRITraceableResultResults[self.domain.currentRITraceableResultIndex]);
                                self.changeSelectedRow();
                            } else {
                                self.domain.firstRITraceableResultLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.RITraceableResultGridContainer, self.RITraceableResultGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.RITraceableResultGridContainer, self.RITraceableResultGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            this.domain.currentRITraceableResultRecord = e.data
            this.domain.currentRITraceableResultIndex = this.domain.RITraceableResultData.indexOf(e.data);
            this.changeSelectedRow();
        };

        return gridConfig;
    }

    getUILayoutView() {
        return [this.criticalView, this.quantityView];
    }

    defaultUiFields() {
        this.quantityView = [
            {
                "id": "qtyOpen",
                "elementType": "number",
                "displayLabelID": "OPEN",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
                "bindValue": "qtyOpen",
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
                "id": "qtyRejected",
                "elementType": "number",
                "displayLabelID": "RTV",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
                "bindValue": "qtyRejected",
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
                "id": "qtyScrap",
                "elementType": "number",
                "displayLabelID": "SCRAPPED",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
                "bindValue": "qtyScrap",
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
        ];
        this.criticalView = [{
                "id": "additionalChanges",
                "elementType": "input",
                "displayLabelID": "ADDITIONAL_CHANGES",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
                "bindValue": "additionalChanges"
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
            },
            {
                "id": "dateCompleted",
                "elementType": "date",
                "displayLabelID": "DATE_INSP_COMPLETE",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
                "bindValue": "dateCompleted"
            },
            {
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
                "id": "dateInsp",
                "elementType": "date",
                "displayLabelID": "DATE_INSP_STARTED",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
                "bindValue": "dateInsp"
            },
        ];
    }
}

export default TraceableResultController;
