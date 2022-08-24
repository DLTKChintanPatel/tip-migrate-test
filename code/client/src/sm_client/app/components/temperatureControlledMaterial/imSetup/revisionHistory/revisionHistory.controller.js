// LINT_TAG 6CBBE8AF368C7C2FF23BDA4892BF1EFA56D04AEC0E57A6C893EAD92F68124673
'use strict';
import $log from 'hlog';
import ImSetupController from '../imSetup.controller';
import GridController from '../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick,
    activatePivotGrid,
    updatePivotGridConfig
} from '../../../grid/grid.controller';

class RevisionHistoryController extends ImSetupController {
    constructor(dataService, $state, imSetupDomain, $stateParams, $q, $scope, $location, $timeout, imSetupService, messageDialogBoxService) {
        super("revisionHistory", imSetupService, dataService, $state, imSetupDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.parentScope = $scope.$parent.$parent.vm;
        this.imSetupService = imSetupService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.gridContainer = this.enums.IM_SETUP_REVISION_HISTORY_GRID_CONTAINER;
        this.genericName = this.enums.IM_SETUP_REVISION_HISTORY_GENERIC_NAME;
        let self = this;
        $scope.$on('IM_REVISION_HISTORY_RECORD_CHANGED', (event, arg) => {
            let dataGrid = getGridInstance(this.gridContainer);
            dataGrid.selectRows(this.domain.currentSelectedRecord);
        });
        this.revisionHistoryGridConfig = this.getListGridConfig(this);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.imSetupService.revisionHistoryGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = e.component;
            this.domain.currentImSetupGridResults = dataGrid.getVisibleRows().map(row => row.data);
            if (this.objectIsEmpty(this.domain.currentSelectedRecord)) {
                dataGrid.selectRowsByIndexes(0);
                this.domain.currentSelectedRecord = this.domain.currentImSetupGridResults[0];
                if (!this.domain.currentSelectedRecord) {
                    this.domain.currentSelectedRecord = {};
                } else {
                    this.loadExcludedLoactionList();
                }
            } else {
                dataGrid.selectRows([ this.domain.currentSelectedRecord ]);
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.imsetup.validation');
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.loadExcludedLoactionList();
                }
            }
        };
        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = (e) => {
            superOnRowScroll(e);
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.gridContainer, self.genericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridContainer, self.genericName, self.gridConfigList, self.vari[0]);
        };

        return gridConfig;
    }
}

export default RevisionHistoryController;
