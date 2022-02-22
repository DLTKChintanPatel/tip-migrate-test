// LINT_TAG 624539E4FB59255D1A395458EAFDB511F53B7CEFFC267B6E909B73F6D2622FA2
'use strict';
import $log from 'hlog';
import AmEscalationController from '../amEscalation.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../../grid/grid.controller';
import { openAuditTypeFindForm } from '../../../common/auditTypeFindForm/auditTypeFindForm.controller';

class AmEscalationListController extends AmEscalationController {
    constructor(amEscalationListService, dataService, $state, amescalationdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('auditEscalationList', dataService, amescalationdomain, amEscalationListService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        // super.activate();
        this.amEscGridContainer = 'amEscGridContainer';
        this.dataService = dataService;
        this.amEscalationListService = amEscalationListService;

        this.amEscGridConfig = this.getGridConfig();

        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.amEscalationGridData,
            "paginate": false
        });
        this.gridcanedit = false;

        var self = this;

        $scope.$on('AM_ESC_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });
    }

    getGridConfig() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.amEscalationListService.getAmEscGridColumns(this.vari[0]);
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.keyExpr = [ 'amsn', 'businessUnit' ];
        gridConfig.focusedRowEnabled = true;
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            $log.info('onContentReady', e);
            if (this.domain.amEscalationGridData && this.domain.amEscalationGridData.length > 0) {
                let dataGrid = getGridInstance(self.amEscGridContainer);
                let filter = dataGrid.getCombinedFilter();
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                if (filter) {
                    self.domain.currentEscRecord = {};
                }
                if (!self.isEmpty(self.domain.currentEscRecord)) {
                    self.changeSelectedRow();
                } else {
                    e.component.selectRowsByIndexes(0);
                    self.domain.setCurrentEsc(e.component.getSelectedRowsData()[0], self.userData.businessUnit);
                    this.domain.currentRecordIndex = 0;
                    dataGrid.option("focusedRowIndex", this.domain.currentRecordIndex);
                }
                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);
                self.domain.amEscMapList = self.mapSource.store()._array.slice();
                // dataGrid.filter(filter);
                if (filter || sortOptions) {
                    this.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);

                            self.domain.amEscMapList = items;
                        });
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (e.selectedRowsData[0]) {
                self.domain.setCurrentEsc(e.selectedRowsData[0], self.userData.businessUnit);
            }
            // self.changeSelectedRow();
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                self.domain.currentRecordIndex = e.rowIndex;
                if (gridDoubleClick(e)) {
                    self.domain.setCurrentEsc(self.domain.amEscalationGridData[self.domain.currentRecordIndex], self.userData.businessUnit);
                    self.$state.go('app.amescalation.amescalationform', {}, { "reload": 'app.amescalation.amescalationform' });
                }
            }
        };
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.amEscGridContainer);
        //dataGrid.selectRows(this.domain.origEscRecord, false);

        let key = [ this.domain.origEscRecord.amsn, this.domain.origEscRecord.businessUnit ];
        dataGrid.selectRows([ key ], false);
        dataGrid.option("focusedRowIndex", this.domain.currentRecordIndex);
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
        params.auditType = this.domain.auditTypeQuery;
        params.amsn = this.domain.sequenceQuery;
        params.fromDate = this.domain.fromQuery;
        params.toDate = this.domain.toQuery;
        params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;

        var self = this;
        this.amEscalationListService.getAmEscalations(params).then(data => {
            $log.info("getAmEscalations results: ", data);
            if (data.message) {
                let warningMessage = self.getVariMessage(data.message);
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.domain.amEscalationGridData = data.escRecords;
                if (self.domain.amEscalationGridData && self.domain.amEscalationGridData.length) {
                    self.domain.currentRecordIndex = 0;
                    self.domain.setCurrentEsc(self.domain.amEscalationGridData[self.domain.currentRecordIndex]);
                    self.mapSource = new DevExpress.data.DataSource({
                        "store":    self.domain.amEscalationGridData,
                        "paginate": false
                    });
                } else {
                    self.domain.currentRecordIndex = -1;
                    self.domain.clearCurrent();
                }
                if (data.maxExceeded) {
                    let warningMessage = self.vari[0].RESULT_EXCEEDED_MAX_RECORD_COUNT;
                    self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
        });
    }

    clearQuery() {
        this.domain.auditTypeQuery = '';
        this.domain.sequenceQuery = '';
        this.domain.fromQuery = null;
        this.domain.toQuery = null;
    }

    openAuditTypeFind() {
        openAuditTypeFindForm(this, false);
        angular.element('#auditTypeQuery').modal('show');
    }

    auditTypeFindFormGridClickOK(row) {
        angular.element('#auditTypeQuery').modal('hide');
        this.domain.auditTypeQuery = row.auditTypeCode;
    }
}

export default AmEscalationListController;
