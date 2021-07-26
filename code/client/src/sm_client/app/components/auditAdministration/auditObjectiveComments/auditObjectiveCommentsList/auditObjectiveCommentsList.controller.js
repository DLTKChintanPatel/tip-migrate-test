// LINT_TAG A5B24EFB49554E7EB11F10CEAF162BB020AACAF2D17A0CBEABCAD6A8B8625AB0
'use strict';
import $log from 'hlog';
import AuditObjectiveCommentsController from '../auditObjectiveComments.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../../grid/grid.controller';

class AuditObjectiveCommentsListController extends AuditObjectiveCommentsController {
    constructor(auditObjectiveCommentsListService, dataService, $state, auditobjectivecommentsdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('auditObjectiveCommentsList', dataService, auditobjectivecommentsdomain, auditObjectiveCommentsListService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        // super.activate();
        this.aocListGridContainer = 'aocListGridContainer';
        this.dataService = dataService;
        this.auditObjectiveCommentsListService = auditObjectiveCommentsListService;

        this.aocListGridConfig = this.getGridConfig();
        this.domain.aocListGridData = this.domain.aocListGridData || [];

        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.aocListGridData,
            "paginate": false
        });
        this.gridcanedit = false;

        var self = this;

        $scope.$on('AOC_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });

        $scope.$on('AOC_RECORD_DELETE', function (event, arg) {
            let dataGrid = getGridInstance(self.aocListGridContainer);
            dataGrid.refresh();
        });
    }

    getGridConfig() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.auditObjectiveCommentsListService.getAOCListGridColumns(this.vari[0]);
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 8
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            $log.info('onContentReady', e);
            let dataGrid = getGridInstance(self.aocListGridContainer);
            let filter = dataGrid.getCombinedFilter();
            let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
            if (!self.isEmpty(self.domain.currentAOCRecord)) {
                self.changeSelectedRow();
            } else {
                e.component.selectRowsByIndexes(0);
                self.domain.setCurrentAOC(e.component.getSelectedRowsData()[0], self.userData.businessUnit);
            }
            self.mapSource.filter(filter ? filter : null);
            self.mapSource.sort(sortOptions ? sortOptions : null);
            self.domain.aocMapList = self.mapSource.store()._array;
            // dataGrid.filter(filter);
            if (filter || sortOptions) {
                this.mapSource.load()
                    .done(function (items) {
                        $log.info('My filtered datasource', items);

                        self.domain.aocMapList = items;
                        self.domain.currentRecordIndex = self.domain.aocMapList.indexOf(self.domain.origAOCRecord);
                        if (self.domain.currentRecordIndex < 0) {
                            self.domain.currentAOCRecord = {};
                        }
                    });
            } else {
                self.domain.currentRecordIndex = self.domain.aocMapList.indexOf(self.domain.origAOCRecord);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            self.domain.setCurrentAOC(e.selectedRowsData[0], self.userData.businessUnit);
            self.changeSelectedRow();
            gridConfig.onRowScroll(e);
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                self.domain.currentRecordIndex = e.rowIndex;
                if (gridDoubleClick(e)) {
                    this.$state.go('app.auditobjectivecomments.auditobjectivecommentsform', {}, { "reload": 'app.auditobjectivecomments.auditobjectivecommentsform' });
                }
            }
        };
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.aocListGridContainer);
        dataGrid.selectRows(this.domain.origAOCRecord, false);
    }

    isEmpty(obj) {
        for (var key in obj) {
            if (obj.hasOwnProperty(key)) {
                return false;
            }
        }
        return true;
    }

    runQuery() {
        if (this.domain.recordChanged) {
            let warningMessage = this.vari[0].SAVE_DATA_WARNING;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        let params = {};
        params.businessUnit = this.userData.businessUnit;
        params.description = this.domain.descQuery;
        params.rStatus = this.domain.activeQuery ? 'A' : 'I';

        var self = this;
        this.auditObjectiveCommentsListService.getObjectiveComments(params).then(data => {
            $log.info("getObjectiveComments results: ", data);
            if (data.message) {
                let warningMessage = self.getVariMessage(data.message);
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.domain.aocListGridData = data.objectiveComments || [];
                if (self.domain.aocListGridData && self.domain.aocListGridData.length) {
                    self.domain.currentRecordIndex = 0;
                    self.domain.setCurrentAOC(self.domain.aocListGridData[self.domain.currentRecordIndex], self.userData.businessUnit);
                } else {
                    self.domain.currentRecordIndex = -1;
                    self.domain.clearCurrent();
                }
                this.mapSource = new DevExpress.data.DataSource({
                    "store":    this.domain.aocListGridData,
                    "paginate": false
                });
                if (data.maxExceeded) {
                    let warningMessage = self.vari[0].RESULT_EXCEEDED_MAX_RECORD_COUNT;
                    self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
        });
    }

    clearFields() {
        this.domain.activeQuery = true;
        this.domain.descQuery = '';
    }
}

export default AuditObjectiveCommentsListController;
