// LINT_TAG 94D28716069CABD0DFE1A64694D4F2F02FCDD90628E4D9752DF6BB2EE4A4FDED
'use strict';
import $log from 'hlog';
import ReceivingInspectionController from '../receivingInspection.controller'
import GridController from '../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    activatePivotGrid,
    updatePivotGridConfig
} from '../../grid/grid.controller';

class ReceivingInspectionCriteriaController extends ReceivingInspectionController {
    constructor(receivingInspectionCriteriaService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $location, $timeout, receivingInspectionService, messageDialogBoxService) {
        super("receivingInspectionCriteria",receivingInspectionCriteriaService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope,$timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.receivingInspectionCriteriaService = receivingInspectionCriteriaService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.receivingInspectionService = receivingInspectionService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.RICriteriaGridContainer = this.enums.RECEIVING_INSPECTION_CRITERIA_LIST_GRID_CONTAINER;
        this.RICriteriaGenericName = this.enums.RECEIVING_INSPECTION_CRITERIA_LIST_GENERIC_NAME;

        let self = this;

        $scope.$on('RECEIVING_INSPECTION_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });

        this.mapSource = new DevExpress.data.DataSource({
            store: this.domain.RICriteriaListData.slice(),
            paginate: false
        });
        this.RICriteriaGridConfig = this.getListGridConfig(this);
        this.getAttachmentSettings();
    }

    loadData() {

    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.RICriteriaGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRICriteria, false);
    }

    getAttachmentSettings() {
        this.instructionAttachSettings = {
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
        this.resultAttachSettings = {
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
        this.setupAttachBars(this.instructionAttachSettings);
        this.setupAttachBars(this.resultAttachSettings);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.receivingInspectionCriteriaService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            enabled: true
        };
        gridConfig.scrolling = {
            mode: 'infinite'
        };
        gridConfig.height = 250;
        gridConfig.bindingOptions = {
            dataSource: 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.RICriteriaGridContainer);

            if (this.domain.RICriteriaListData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentSelectedRICriteria;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.receivingInspectionCriteriaRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.receivingInspectionCriteriaRowData) {
                        this.domain.currentSelectedRICriteria = self.receivingInspectionCriteriaRowData
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentRICriteriaGridResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentRICriteriaGridResults = items;
                            if (!self.domain.firstRICriteriaLoad) {
                                self.domain.currentRICriteriaIndex = 0;
                                self.setRecord(self.domain.currentRICriteriaGridResults[self.domain.currentRICriteriaIndex]);
                                self.changeSelectedRow();
                            } else {
                                self.domain.firstRICriteriaLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.RICriteriaGridContainer, self.RICriteriaGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.RICriteriaGridContainer, self.RICriteriaGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            this.domain.currentSelectedRICriteria = e.data
            this.domain.currentRICriteriaIndex = this.domain.RICriteriaListData.indexOf(e.data);
            this.changeSelectedRow();
        };

        return gridConfig;
    }
}

export default ReceivingInspectionCriteriaController;
