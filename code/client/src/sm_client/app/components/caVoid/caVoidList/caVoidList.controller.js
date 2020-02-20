// LINT_TAG 4734262554E06E6D15BFF73D529CEB5738CF67D568B9A8FEB3A53FA6F67167BF
'use strict';
import $log from 'hlog';
import caVoidController from '../caVoid.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../grid/grid.controller';

class caVoidListController extends caVoidController {
    constructor(caVoidListService, dataService, $state, cavoiddomain, $stateParams, $q, $scope, $timeout) {
        super('caVoidList', dataService, cavoiddomain, caVoidListService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.caVoidListService = caVoidListService;

        this.caVoidGridContainer = "caVoidGridContainer";
        this.caVoidGridConfig = this.getCaVoidGridConfig(this);

        var self = this;
        $scope.$on('CA_VOID_CHANGED', function () {
            self.changeSelectedRow();
        });
    }

    getCaVoidGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.caVoidListService.getListGridColumns(self.vari[0]);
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
            "enabled":  false,
            "pageSize": 8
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
                    $log.info("currentVoidIndex:", self.domain.currentVoidIndex);
                    e.component.selectRows([ self.domain.currentVoidRecord ]);
                }
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (gridDoubleClick(e)) {
                self.navToFormViewTab(e);
            } else {
                self.domain.currentVoidIndex = self.domain.voidGridData.indexOf(e.data);
                self.domain.currentVoidRecord = self.domain.voidGridData[self.domain.currentVoidIndex];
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
        let dataGrid = getGridInstance(this.caVoidGridContainer);
        this.scrollToListRow(dataGrid, this.domain.currentVoidIndex);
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
        angular.element('#warningMessCaVoidList').modal('hide');
    }

    navToFormViewTab() {
        this.navigateToPage("cavoidform", null, false);
    }
}

export default caVoidListController;
