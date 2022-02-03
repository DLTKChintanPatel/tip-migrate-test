// LINT_TAG C40E9B1FEE2003EC7EB09BC4A4ED9A1C0AD22319F5C66EA99105831A58138052
'use strict';
import $log from 'hlog';
import AmPassFailCodeController from '../amPassFailCode.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, gridDoubleClick, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

class AmPassFailCodeListController extends AmPassFailCodeController {
    constructor(amPassFailCodeListService, dataService, $state, ampassfailcodedomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('amPassFailCodeList', dataService, ampassfailcodedomain, amPassFailCodeListService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        // super.activate();
        this.ampfListGridContainer = this.enums.AM_PASS_FAIL_CODE_GRID_CONTAINER;
        this.ampfListGridGenericName = this.enums.AM_PASS_FAIL_CODE_GENERIC_NAME;
        this.dataService = dataService;
        this.amPassFailCodeListService = amPassFailCodeListService;

        this.ampfListGridConfig = this.getGridConfig();

        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.amPfListGridData,
            "paginate": false
        });
        this.gridcanedit = false;

        var self = this;

        $scope.$on('AMPF_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });

        $scope.$on('AMPF_RECORD_DELETE', function (event, arg) {
            let dataGrid = getGridInstance(self.ampfListGridContainer);
            dataGrid.refresh();
        });
        this.firstLoad = true;
    }

    getGridConfig() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.amPassFailCodeListService.getAmPfListGridColumns(this.vari[0]);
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
            if (this.firstLoad) {
                this.firstLoad = false;
                if (!this.objectIsEmpty(this.domain.gridSettings)) {
                    this.domain.gridSettings.selectedRowKeys = [];
                    e.component.state(this.domain.gridSettings);
                }
            }
            let dataGrid = getGridInstance(self.ampfListGridContainer);
            let filter = dataGrid.getCombinedFilter();
            let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
            let keys = e.component.getSelectedRowKeys();
            let index = keys.length > 0 ? this.domain.amPfListGridData.findIndex(row => row.amPfCodesPk == keys[0].amPfCodesPk) : -1;
            if (index == -1 && self.domain.currentAmPfRecord == null) {
                e.component.selectRowsByIndexes(0);
                self.domain.setCurrentAmPf(e.component.getSelectedRowsData()[0], self.userData.businessUnit);
            } else if (self.domain.currentAmPfRecord) {
                e.component.selectRows(this.domain.currentAmPfRecord, false);
            }
            self.mapSource.filter(filter ? filter : null);
            self.mapSource.sort(sortOptions ? sortOptions : null);
            self.domain.amPfMapList = self.mapSource.store()._array.slice();
            // dataGrid.filter(filter);
            if (filter || sortOptions) {
                this.mapSource.load()
                    .done(function (items) {
                        $log.info('My filtered datasource', items);

                        self.domain.amPfMapList = items;
                        self.domain.currentRecordIndex = self.domain.amPfMapList.indexOf(self.domain.origAmPfRecord);
                    });
            } else {
                self.domain.currentRecordIndex = self.domain.amPfMapList.indexOf(self.domain.origAmPfRecord);
            }
            this.domain.gridSettings = e.component.state();
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            self.domain.setCurrentAmPf(e.selectedRowsData[0], self.userData.businessUnit);
            self.changeSelectedRow();
            gridConfig.onRowScroll(e);
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                self.domain.currentRecordIndex = e.rowIndex;
                if (gridDoubleClick(e)) {
                    if (this.domain.amPfMapList != null && this.domain.amPfMapList.length > 0) {
                        self.domain.setCurrentAmPf(self.domain.amPfMapList[self.domain.currentRecordIndex], self.userData.businessUnit);
                    } else {
                        self.domain.setCurrentAmPf(self.domain.amPfListGridData[self.domain.currentRecordIndex], self.userData.businessUnit);
                    }
                    self.$state.go('app.ampassfailcode.ampassfailcodeform', {}, { "reload": 'app.ampassfailcode.ampassfailcodeform' });
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.ampfListGridContainer, this.ampfListGridGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, this, this.ampfListGridContainer, this.ampfListGridGenericName, this.gridConfigList, this.vari[0] );
        };
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.ampfListGridContainer);
        dataGrid.selectRows(this.domain.origAmPfRecord, false);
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
        params.pfCode = this.domain.pfCodeQuery;
        params.rStatus = this.domain.activeQuery ? 'A' : 'I';
        params.pfCodeDesc = this.domain.pfCodeDescQuery;
        params.pfCodeStatus = this.domain.pfCodeStatQuery;

        var self = this;
        this.amPassFailCodeListService.getAmPassFailCodes(params).then(data => {
            $log.info("getAmPassFailCodes results: ", data);
            if (data.message) {
                let warningMessage = self.getVariMessage(data.message);
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.domain.amPfListGridData = data.amPfCodes;
                if (self.domain.amPfListGridData && self.domain.amPfListGridData.length) {
                    self.domain.currentRecordIndex = 0;
                    self.domain.setCurrentAmPf(self.domain.amPfListGridData[self.domain.currentRecordIndex], this.userData.businessUnit);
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
        this.domain.pfCodeQuery = '';
        this.domain.pfCodeDescQuery = '';
        this.domain.pfCodeStatQuery = '';
    }
}

export default AmPassFailCodeListController;
