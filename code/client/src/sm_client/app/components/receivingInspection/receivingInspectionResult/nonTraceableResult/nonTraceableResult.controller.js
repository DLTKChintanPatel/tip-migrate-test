// LINT_TAG 20815AA0F66B182B247C950584BCABEA2214CBCA837BB6CFAB13F5100C24B98F
'use strict';
import $log from 'hlog';
import ReceivingInspectionController from '../../receivingInspection.controller'
import GridController from '../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    activatePivotGrid,
    updatePivotGridConfig
} from '../../../grid/grid.controller';

class NonTraceableResultController extends ReceivingInspectionController {
    constructor(nonTraceableResultService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $location, $timeout, receivingInspectionService, messageDialogBoxService) {
        super("nonTraceableResult",nonTraceableResultService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope,$timeout, messageDialogBoxService)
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

    getAttachmentSettings() {
        this.inspectorsRemarksSettings = {
            "isViewOnly": false,
            "moduleType": "RI",
            "canInsertAttachment": false,
            "maxAttachmentSize": 0,
            "allowProprietary": false,
            "canShowProprietary": false,
            "businessUnit": "",
            "attachmentGrp": 0,
            "viewingDoc": false,
        };
    }

    inspectorsRemarksSaveEvent(attachmentGrp) {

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
}

export default NonTraceableResultController;
