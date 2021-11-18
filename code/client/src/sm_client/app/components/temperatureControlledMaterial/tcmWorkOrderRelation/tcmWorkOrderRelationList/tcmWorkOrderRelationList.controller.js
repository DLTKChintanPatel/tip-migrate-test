// LINT_TAG ABBE6FBA44BC9F473DFF7CAD91BCEA5BB719BCB6A6D34A894BF1B41582509DE7
'use strict';

import $log from 'hlog';
import tcmWorkOrderRelationController from '../tcmWorkOrderRelation.controller';
import GridController from '../../../grid/grid.controller';
import {
    gridGetSelectedRowKeys,
    getGridInstance,
    gridDoubleClick,
    getQueryConfig,
    getToolBarConfig,
    initGridStateStoring
} from '../../../grid/grid.controller';

class tcmWorkOrderRelationListController extends tcmWorkOrderRelationController {
    constructor(tcmWorkOrderRelationListService, dataService, tcmWorkOrderRelationDomain, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super('tcmWorkOrderList', dataService, tcmWorkOrderRelationDomain, $state, $q, $scope, $timeout, messageDialogBoxService);

        this.tcmWorkOrderRelationListService = tcmWorkOrderRelationListService;
        this.dataService = dataService;
        this.domain = tcmWorkOrderRelationDomain;
        this.Scope = $scope;
        this.tcmWorkOrderGridData = [];
        this.firstLoad = true;
        this.domain.mode = this.enums.FROM_MODE_BROWSE;

        // CLEAR UNSAVED CHANGES ON PAGE CHANGE
        this.domain.currentInputField = {
            "parentWorkOrder": "",
            "childWorkOrder":  ""
        };
        this.domain.currentBuffer = [];

        let self = this;
        this.reLoadData();
        this.Scope.$on('TCM_WORK_ORDER_RECORD_CHANGED', function(evt, arg) {
            self.reLoadData();
            self.changeSelectedRow();
        });
        this.Scope.$on('NEW_QUERY', function(evt, arg) {
            self.loadData();
        });
        if (this.domain.currentInputField.parentWorkOrder && this.domain.currentInputField.parentWorkOrder != "") {
            this.loadData();
        }
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.tcmWorkOrderGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    loadData() {
        let params = {
            "rStatus":          'A',
            "businessUnit":     this.userData.businessUnit,
            "parentIdentifier": this.domain.currentInputField.parentWorkOrder
        };
        this.tcmWorkOrderRelationListService.getTcmWorkOrderRelationList(params)
            .then(data => {
                if (data.message === null) {
                    if (data.tcmWoRelationList != null) {
                        for (let tcmWoRelation of data.tcmWoRelationList) {
                            tcmWoRelation.dateScheduled = this.dateToFrmtDateDetailed(tcmWoRelation.dateScheduled);
                            tcmWoRelation.dateReleased = this.dateToFrmtDateDetailed(tcmWoRelation.dateReleased);
                            tcmWoRelation.revisedAt = this.dateToFrmtDateDetailed(tcmWoRelation.revisedAt);
                        }
                        this.domain.originalGridData = data.tcmWoRelationList;
                    } else {
                        this.domain.originalGridData = [];
                    }
                    // check if there is any data in buffer
                    // if there is then add to originalGridData
                    if (this.domain.currentBuffer.length > 0) {
                        let newRecords = this.domain.currentBuffer.filter(function (item) {
                            return item.meta.intent === 'C';
                        });
                        this.domain.originalGridData = this.domain.originalGridData.concat(newRecords);
                    }
                    this.tcmWorkOrderGridData = this.domain.originalGridData;
                } else {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                this.reLoadData();
            });
    }

    reLoadData() {
        if (this.domain.originalGridData) {
            this.tcmWorkOrderGridData = this.domain.originalGridData;
        } else {
            this.tcmWorkOrderGridData = this.domain.originalGridData;
        }
        this.tcmWorkOrderGridConfig = this.listGetGridConfig(this);
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.originalGridData.slice(),
            "paginate": false
        });
        if (this.domain.mode == this.enums.FROM_MODE_BROWSE) {
            this.domain.setBrowseModeButtonState();
        }
    }

    listGetGridConfig(self) {
        //Load default config from Grid Component
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = [ {
            "alignment":    'center',
            "dataField":    'parentWorkOrder',
            "caption":      self.vari[0].PARENT_WORK_ORDER,
            "allowEditing": false
        },
        {
            "alignment": 'center',
            "dataField": 'childWorkOrder',
            "caption":   self.vari[0].CHILD_WORK_ORDER
        },
        {
            "alignment": 'center',
            "dataField": 'desc',
            "caption":   self.vari[0].DESCRIPTION
        },
        {
            "alignment": 'center',
            "dataField": 'partNumber',
            "caption":   self.vari[0].PART_NUMBER
        },
        {
            "alignment": 'center',
            "dataField": 'orderQuantity',
            "caption":   self.vari[0].ORDER_QUANTITY
        },
        {
            "alignment": 'center',
            "dataField": 'dateReleased',
            "dataType":  'date',
            "caption":   self.vari[0].DATE_RELEASED
        },
        {
            "alignment": 'center',
            "dataType":  'date',
            "dataField": 'dateScheduled',
            "caption":   self.vari[0].DATE_SCHEDULED
        },
        {
            "alignment": 'center',
            "dataField": 'revisedAt',
            "caption":   self.vari[0].DATE_REVISED,
            "dataType":  'date'
        },
        {
            "alignemt":  'center',
            "dataField": 'revisedBy',
            "caption":   self.vari[0].REVISED_BY
        }
        ];
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.tcmWorkOrderGridContainer);

            if (this.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.tcmWorkOrderRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.tcmWorkOrderRowData) {
                        this.domain.currentSelectedRecord = self.tcmWorkOrderRowData;
                        this.updateInputField();
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentTcmWorkOrderGridResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            self.domain.currentTcmWorkOrderGridResults = items;
                        });
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (this.domain.mode == this.enums.FROM_MODE_NEW || this.domain.mode == this.enums.FROM_MODE_EDIT) {
                let selectedRows = e.selectedRowKeys;
                e.component.selectRows(this.domain.currentSelectedRecord);
            }
        };

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (this.domain.mode == this.enums.FROM_MODE_NEW || this.domain.mode == this.enums.FROM_MODE_EDIT) {
                    return;
                }
                this.domain.currentSelectedRecord = e.data;
                this.domain.currentRecordIndex = this.domain.currentTcmWorkOrderGridResults.indexOf(e.data);

                // update input field here because onSelectionChanged is fired before onRowClick.
                this.updateInputField();
                // selection change. So, update browse mode button state
                if (this.domain.mode == this.enums.FROM_MODE_BROWSE) {
                    this.domain.setBrowseModeButtonState();
                }

                if (gridDoubleClick(e)) {
                    $log.info(e);
                }
            }
        };

        gridConfig.onRowInserted = (e) => {
            let newRowData = e.data;
            $log.info(newRowData);
        };
        gridConfig.onRowUpdated = (e) => {
            $log.info("Row Updated", e);
        };
        gridConfig.onRowRemoved = (e) => {
            $log.info("Row Deleted", e);
        };
        gridConfig.onInitNewRow = (e) => {
            $log.info('New row initiated');
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.tcmWorkOrderGridContainer, self.tcmWorkOrderGridListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.tcmWorkOrderGridContainer, self.tcmWorkOrderGridListGenericName, self.tcmWorkOrderGridConfig, self.vari[0], self.qyeryButton);
        };

        return gridConfig;
    }
}

export default tcmWorkOrderRelationListController;
