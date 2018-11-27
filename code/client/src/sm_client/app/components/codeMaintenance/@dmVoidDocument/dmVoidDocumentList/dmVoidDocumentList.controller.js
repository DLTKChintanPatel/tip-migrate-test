// LINT_TAG B3E221AD6CD32AE99CA77F60464152E5A30FE33292C4A225CACA3B62DFE24E32
'use strict';
import $log from 'hlog';
import dmVoidDocumentController from '../dmVoidDocument.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../../grid/grid.controller';

class dmVoidDocumentListController extends dmVoidDocumentController {
    constructor(dmVoidDocumentListService, dataService, $state, dmvoiddocumentdomain, $stateParams, $q, $scope, $timeout) {
        super('dmVoidDocumentList', dataService, dmvoiddocumentdomain, dmVoidDocumentListService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dmVoidDocumentListService = dmVoidDocumentListService;

        this.dmVoidDocumentGridContainer = "dmVoidDocumentGridContainer";
        this.dmVoidDocumentGridConfig = this.getDMVoidDocumentGridConfig(this);

        var self = this;
        $scope.$on('NC_VOID_CHANGED', function () {
            self.changeSelectedRow();
        });
    }

    getDMVoidDocumentGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.dmVoidDocumentListService.getListGridColumns(self.vari[0]);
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
                    e.component.selectRowsByIndexes([0]);
                    self.domain.currentVoidIndex = 0;
                    self.domain.currentVoidRecord = self.domain.voidGridData[0];
                } else {
                    $log.info("currentVoidIndex:", self.domain.currentVoidIndex)
                    this.scrollToListRow(e.component, this.domain.currentVoidIndex);
                    e.component.selectRows([self.domain.currentVoidRecord]);
                    //e.component.selectRowsByIndexes([self.domain.currentVoidIndex]);
                }
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if(gridDoubleClick(e)) {
                self.navToFormViewTab(e);
            } else {
                self.domain.currentVoidIndex = self.domain.voidGridData.indexOf(e.data);
                self.domain.currentVoidRecord = self.domain.voidGridData[self.domain.currentVoidIndex];
            }
        };
        return gridConfig;
    }

    changeSelectedRow() {
        $log.info("changeSelectedRow: ", this.domain.currentVoidIndex);
        let dataGrid = getGridInstance(this.dmVoidDocumentGridContainer);
        this.scrollToListRow(dataGrid, this.domain.currentVoidIndex);
        dataGrid.selectRows([this.domain.currentVoidRecord]);
        dataGrid.repaintRows([this.domain.currentVoidIndex]);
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
        angular.element('#warningMessDMVoidDocumentList').modal('hide');
    }

    navToFormViewTab() {
        this.navigateToPage("dmvoiddocumentform", null, false);
    }
}

export default dmVoidDocumentListController;