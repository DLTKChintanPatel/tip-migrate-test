// LINT_TAG F8F01636C6A466B99AE8ACC4A049608BFA36A6A0635096F10971D729B8447570
'use strict';
import $log from 'hlog';
import ncVoidController from '../ncVoid.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../grid/grid.controller';

class ncVoidListController extends ncVoidController {
    constructor(ncVoidListService, dataService, $state, ncvoiddomain, $stateParams, $q, $scope, $timeout) {
        super('ncVoidList', dataService, ncvoiddomain, ncVoidListService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.ncVoidListService = ncVoidListService;

        this.ncVoidGridContainer = "ncVoidGridContainer";
        this.ncVoidGridConfig = this.getNcVoidGridConfig(this);

        var self = this;
        $scope.$on('NC_VOID_CHANGED', function () {
            self.changeSelectedRow();
        });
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
            "mode": "standard"
        };
        gridConfig.height = 500;
        //gridConfig.pageSize = 10;
        gridConfig.bindingOptions = {
            'dataSource':            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            if (self.domain.voidGridData.length > 0) {
                if (self.domain.currentVoidIndex < 0) {
                    e.component.selectRowsByIndexes([ 0 ]);
                    self.domain.currentVoidIndex = 0;
                    self.domain.currentVoidRecord = self.domain.voidGridData[0];
                } else {
                    //Uncommenting following code take user to selected row hence use can't scroll where he/she want
                    // $log.info("currentVoidIndex:", self.domain.currentVoidIndex)
                    // this.scrollToListRow(e.component, this.domain.currentVoidIndex);
                    // e.component.selectRows([self.domain.currentVoidRecord]);
                    //e.component.selectRowsByIndexes([self.domain.currentVoidIndex]);
                }
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.navToFormViewTab(e);
                } else {
                    self.domain.currentVoidIndex = self.domain.voidGridData.indexOf(e.data);
                    self.domain.currentVoidRecord = self.domain.voidGridData[self.domain.currentVoidIndex];
                }
            }
        };

        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            superOnRowScroll(e);
        };

        return gridConfig;
    }

    changeSelectedRow() {
        $log.info("changeSelectedRow: ", this.domain.currentVoidIndex);
        let dataGrid = getGridInstance(this.ncVoidGridContainer);
        // this.scrollToListRow(dataGrid, this.domain.currentVoidIndex);
        dataGrid.selectRows([ this.domain.currentVoidRecord ]);
        dataGrid.repaintRows([ this.domain.currentVoidIndex ]);
    }

    scrollToListRow(dataGrid, rowIndex) {
        $log.info("pageIndex:", dataGrid.pageIndex());
        if (rowIndex >= 0) {
            let pgSize = dataGrid.pageSize();
            $log.info("pgSize: ", pgSize);
            let pageIndex = Math.floor(rowIndex / pgSize);
            $log.info("pageIndex:", pageIndex);
            if (pageIndex !== dataGrid.pageIndex()) {
                dataGrid.pageIndex(pageIndex);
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
