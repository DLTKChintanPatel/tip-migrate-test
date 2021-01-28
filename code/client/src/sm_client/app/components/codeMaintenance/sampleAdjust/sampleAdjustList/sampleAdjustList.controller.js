// LINT_TAG 183ED55BA4B1963B055F77AB71CCB6DD7B4D7B7992DF4101FCF7E713B7DFE943
'use strict';
import $log from 'hlog';
import GridController from '../../../grid/grid.controller';
import { getGridInstance } from '../../../grid/grid.controller';
import SampleAdjustController from '../sampleAdjust.controller';

class SampleAdjustListController extends SampleAdjustController {
    constructor(sampleAdjustListService, dataService, $state, sampleAdjustDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super("sampleAdjustList", sampleAdjustListService, dataService, $state, sampleAdjustDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);

        this.sampleAdjustListService = sampleAdjustListService;

        this.sampleAdjustGridContainer = "sampleAdjustGridContainer";
        this.sampleAdjustGridConfig = this.getGridConfig();

        var self = this;

        $scope.$on('SELECT_CHANGED', () => {
            self.changeSelectedRow(self);
        });

        this.activate();
    }

    activate() {
        super.activate();
    }

    getGridConfig() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.sampleAdjustListService.getColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'row',
            "allowAdding":   false,
            "allowDeleting": false,
            "allowUpdating": false
        };
        gridConfig.sorting = {
            "mode": 'none'
        };
        gridConfig.headerFilter = {
            "visible": false
        };
        gridConfig.filterRow = {
            "visible": false
        };
        gridConfig.searchPanel = {
            "visible": false
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if (self.domain.autoLevelListData.length > 0) {
                if ( keys.length == 0 &&  self.domain.currentRecord == null) {
                    e.component.selectRowsByIndexes( 0 );
                    self.domain.currentRecordIndex = 0;
                    self.domain.currentRecord = (self.domain.autoLevelListData && self.domain.autoLevelListData.length > 0) ? self.domain.autoLevelListData[0] : {};
                } else {
                    e.component.selectRowsByIndexes(self.domain.autoLevelListData.indexOf(self.domain.currentRecord));
                    self.domain.currentRecordIndex = self.domain.autoLevelListData.indexOf(self.domain.currentRecord);
                    self.domain.currentRecord = self.domain.autoLevelListData[self.domain.currentRecordIndex];
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            self.domain.currentRecordIndex = self.domain.autoLevelListData.indexOf(e.selectedRowsData[0]);
            self.domain.currentRecord = self.domain.autoLevelListData[self.domain.currentRecordIndex];
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                self.domain.currentRecordIndex = self.domain.autoLevelListData.indexOf(e.data);
                self.domain.currentRecord = self.domain.autoLevelListData[self.domain.currentRecordIndex];
                self.$state.go('app.codemaintenance.sampleadjust.sampleadjustdetail');
            }
        };
        return gridConfig;
    }

    changeSelectedRow(self) {
        let gridInstance = getGridInstance(self.sampleAdjustGridContainer);
        gridInstance.selectRowsByIndexes(self.domain.currentRecordIndex);
        this.domain.currentRecord = self.domain.autoLevelListData[self.domain.currentRecordIndex];
    }
}

export default SampleAdjustListController;
