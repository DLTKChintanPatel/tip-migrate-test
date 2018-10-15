// LINT_TAG EC066C957CCFDBF5A05D6DD1692F0EB3279671C9AFDB68C0AD8E5FABEE69343A
'use strict';
import $log from 'hlog';
import ncVoidController from '../ncVoid.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance } from '../../grid/grid.controller';

class ncVoidListController extends ncVoidController {
    constructor(ncVoidListService, dataService, $state, ncvoiddomain, $stateParams, $q, $scope, $timeout) {
        super('ncVoidList', dataService, ncvoiddomain, ncVoidListService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.ncVoidListService = ncVoidListService;
        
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
        //gridConfig.pageSize = 10;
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
            if (self.domain.voidGridData.length > 0) {
                if (self.domain.currentVoidIndex < 0) {
                    e.component.selectRowsByIndexes(0);
                    self.domain.currentVoidIndex = 0;
                    self.domain.currentVoidRecord = self.domain.voidGridData[0];
                } else {
                    $log.info("crrentVoidIndex:", self.domain.currentVoidIndex)
                    e.component.selectRowsByIndexes(self.domain.currentVoidIndex);
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e, self.domain.currentVoidIndex);
            self.domain.currentVoidIndex = self.domain.voidGridData.indexOf(e.selectedRowsData[0]);
            $log.info("index: ", self.domain.currentVoidIndex);
            self.domain.currentVoidRecord = self.domain.voidGridData[self.domain.currentVoidIndex];
            $log.info("rec: ", self.domain.currentVoidRecord);
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            self.navToFormViewTab(e);
        };
        return gridConfig;
    }

    changeSelectedRow () {
        $log.info("changeSelectedRow: ", this.domain.currentVoidIndex);
        let dataGrid = getGridInstance( this.ncVoidGridContainer );
        this.scrollToListRow( dataGrid, this.domain.currentVoidIndex );
        dataGrid.selectRowsByIndexes( this.domain.currentVoidIndex );
    }

    scrollToListRow ( dataGrid, rowIndex ) {
        $log.info("pageIndex:", dataGrid.pageIndex());
        if ( rowIndex >= 0 ) {
            let pgSize = dataGrid.pageSize();
            $log.info("pgSize: ", pgSize);
            let pageIndex = Math.floor( rowIndex / pgSize );
            $log.info("pageIndex:", pageIndex);
            if ( pageIndex !== dataGrid.pageIndex() ) {
                dataGrid.pageIndex( pageIndex );
            }
        }
    }

    warningClickOk() {
        angular.element('#warningMessNcVoidList').modal('hide');
    }

    navToFormViewTab() {
        this.navigateToPage("ncvoidform", null, false);
    }
}

export default ncVoidListController;