'use strict';
import $log from 'hlog';
import NcVoidController from '../ncVoid.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance } from '../../grid/grid.controller';

class NcVoidListController extends NcVoidController {
    constructor(ncVoidListService, dataService, $state, ncvoiddomain, $stateParams, $q, $scope, $compile, $timeout) {
        super('ncVoidList', dataService, ncvoiddomain, ncVoidListService, $state, $stateParams, $q, $scope, $compile, $timeout);

        this.dataService = dataService;
        this.ncVoidListService = ncVoidListService;
        this.domain = ncvoiddomain;

        this.vari = this.dataService.returnLanguage();

        this.ncVoidGridContainer = "ncVoidGridContainer";
        this.ncVoidGridConfig = this.getNcVoidGridConfig(this);

        var self = this;
        $scope.$on( 'NC_VOID_CHANGED', function () {
            self.changeSelectedRow();
        } );
    }

    getNcVoidGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ncVoidListService.getListGridColumns(self.vari[0]);
        self.baseColumnCount = gridConfig.columns.length;
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.export = {
            "enabled": false
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 500;
        gridConfig.pageSize = 10;
        gridConfig.bindingOptions = {
            'dataSource': 'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding': false,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if (self.domain.voidGridData.length > 0) {
                if (keys.length == 0 && self.domain.currentVoidRecord == null) {
                    e.component.selectRowsByIndexes(0);
                    self.domain.currentVoidIndex = 0;
                    self.domain.currentVoidRecord = (self.domain.voidGridData && self.domain.voidGridData.length > 0) ? self.domain.voidGridData[0] : {};
                } else {
                    e.component.selectRowsByIndexes(self.domain.voidGridData.indexOf(self.domain.currentVoidRecord));
                    self.domain.currentVoidIndex = self.domain.voidGridData.indexOf(self.domain.currentVoidRecord);
                    self.domain.currentVoidRecord = self.domain.voidGridData[self.domain.voidGridData.indexOf(self.domain.currentVoidRecord)];
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            self.domain.currentVoidIndex = self.domain.voidGridData.indexOf(e.selectedRowsData[0]);
            self.domain.currentVoidRecord = self.domain.voidGridData[self.domain.currentVoidIndex];
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            self.navToFormViewTab(e);
        };
        return gridConfig;
    }

    changeSelectedRow () {
        let dataGrid = getGridInstance( this.ncVoidGridContainer );
        dataGrid.selectRows( this.domain.currentVoidRecord, false );
        this.scrollToSelectedListRow( dataGrid, this.domain.currentVoidIndex );
    }

    warningClickOk() {
        angular.element('#warningMessNcVoidList').modal('hide');
    }

    navToFormViewTab(e) {
        this.navigateToPage("ncvoidform", null, false);
    }
}

export default NcVoidListController;