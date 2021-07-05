// LINT_TAG CB3F9E15520572B9CA795D1B6F9CC97E563A2FFED91C69ACAB4CDF91CDFEBC7
'use strict';
import $log from 'hlog';
import SampleMethodToSampleSizeController from '../sampleMethodToSampleSize.controller';
import GridController from '../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick,
    activatePivotGrid,
    updatePivotGridConfig
} from '../../../grid/grid.controller';

class SampleMethodToSampleSizeFormViewController extends SampleMethodToSampleSizeController {
    constructor(sampleMethodToSampleSizeFormViewService, dataService, $state, sampleMethodToSampleSizeDomain, $stateParams, $q, $scope, $location, $timeout, sampleMethodToSampleSizeService, messageDialogBoxService) {
        super("sampleMethodToSampleSizeFormView", sampleMethodToSampleSizeService, dataService, $state, sampleMethodToSampleSizeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.domain = sampleMethodToSampleSizeDomain;
        this.sampleMethodToSampleSizeFormViewService = sampleMethodToSampleSizeFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.sampleMethodToSampleSizeService = sampleMethodToSampleSizeService;
        this.timeout = $timeout;
        this.messageDialogBoxService = messageDialogBoxService;
        this.sampleMethodToSampleSizeGridContainer = this.enums.SAMPLE_METHOD_TO_SAMPLE_SIZE_RELATION_LIST_GRID_CONTAINER;
        this.sampleMethodToSampleSizeGenericName = this.enums.SAMPLE_METHOD_TO_SAMPLE_SIZE_RELATION_LIST_GENERIC_NAME;
        this.samplePlanTypes = [ { "samplePlanType": 'A' }, { "samplePlanType": 'V' } ];
        this.sampleMethodToSampleSizeGridConfig = this.getListGridConfig(this);

        let self = this;

        $scope.$on('SAMPLE_METHOD_RECORD_CHANGED', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.planCode && this.domain.currentSelectedRecord.businessUnit) {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        } else {
            this.domain.originalSizeGridData = [];
            this.domain.sampleMethodToSampleSizeListData = [];
            this.domain.currentSizeRecordIndex = 0;
            this.domain.currentSelectedSizeRecord = null;
            this.domain.currentSampleMethodToSampleSizeGridResults = [];
        }
    }

    changeRecordTo(record) {
        this.gridcanedit = !this.domain.screenReadOnly && (record && record.tipDefault && record.tipDefault != 'T');
        let params = {
            "planCode":     record.planCode,
            "businessUnit": record.businessUnit
        };
        this.sampleMethodToSampleSizeFormViewService.getSampleMethodToSampleSizeList(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.originalSizeGridData = data.aqlSampleList;
                this.domain.sampleMethodToSampleSizeListData = angular.copy(this.domain.originalSizeGridData);
                this.domain.currentSizeRecordIndex = 0;
                this.domain.currentSelectedSizeRecord = null;
                this.domain.currentSampleMethodToSampleSizeGridResults = [];
                this.loadGridData();
            }
        });
    }

    loadGridData() {
        let sampleMethodToSampleSizeListData;
        if (this.domain.sampleMethodToSampleSizeListData) {
            sampleMethodToSampleSizeListData = this.domain.sampleMethodToSampleSizeListData;
        } else {
            sampleMethodToSampleSizeListData = [];
        }
        this.mapSource = new DevExpress.data.DataSource({
            "store":    sampleMethodToSampleSizeListData.slice(),
            "paginate": false
        });
        this.timeout(() => {
            getGridInstance(this.sampleMethodToSampleSizeGridContainer).refresh();
            getGridInstance(this.sampleMethodToSampleSizeGridContainer).repaint();
        }, 0);
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.sampleMethodToSampleSizeGridContainer);
        dataGrid.selectRows([ this.domain.currentSelectedSizeRecord ], false);
    }

    getListGridConfig(self) {
        if (!self) {
            self = this;
        }
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.sampleMethodToSampleSizeFormViewService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.editing = {
            "mode": 'cell'
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.sampleMethodToSampleSizeGridContainer);

            if (this.domain.originalSizeGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentSelectedSizeRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && lastSelectedRow == null) {
                    e.component.selectRowsByIndexes(0);
                    let sampleMethodRowData = e.component.getSelectedRowsData()[0];
                    if (sampleMethodRowData) {
                        this.domain.currentSelectedSizeRecord = sampleMethodRowData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentSampleMethodToSampleSizeGridResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentSampleMethodToSampleSizeGridResults = items;
                            if (!self.domain.firstLoad) {
                                self.domain.currentSizeRecordIndex = 0;
                                self.setRecord(self.domain.currentSampleMethodToSampleSizeGridResults[self.domain.currentSizeRecordIndex]);
                                self.changeSelectedRow();
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = ( columns, refreshColumnOnly) => {
            superCustomizeColumns( columns );
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, (index, col) => {
                if (col.dataField === 'samplePlanType') {
                    col.lookup = {
                        "dataSource": (options) => {
                            return { "store": self.samplePlanTypes };
                        },
                        "valueExpr":   'samplePlanType',
                        "displayExpr": 'samplePlanType'
                    };
                }
            });
        };
        gridConfig.onEditorPreparing = (e) => {
            // if(e.row.data.tipDefault == 'T' || e.row.data.businessUnit != this.userData.businessUnit || (this.domain.recordEdited && e.row.key != this.domain.currentSelectedSizeRecord)) {
            //     e.cancel = true;
            // }
        };
        gridConfig.onEditingStart = (e) => {
            $log.info("onEditingStart: ", e);
            this.domain.currentSizeRecordIndex = e.component.getRowIndexByKey(e.key);
            this.domain.currentSelectedSizeRecord = e.data;
            e.component.selectRows(e.key, false);
            if (e.data.tipDefault == 'T' || e.data.businessUnit != this.userData.businessUnit || (this.domain.recordEdited && e.data != this.domain.currentSelectedSizeRecord)) {
                e.cancel = true;
            }
        };
        gridConfig.onRowUpdating = (e) => {
            if (e.newData.sampleCode) {
                e.newData.sampleCode = e.newData.sampleCode.toUpperCase().substring(0, 1);
            }
            if (e.newData.sampleSize || e.newData.sampleSize == 0) {
                e.newData.sampleSize = Math.trunc(e.newData.sampleSize);
            }
            if (e.newData.rejectQty || e.newData.rejectQty == 0) {
                e.newData.rejectQty = Math.trunc(e.newData.rejectQty);
            }
            if (!this.domain.recordEdited) {
                this.domain.recordEdited = true;
                this.domain.saveDataDisable = false;
                this.domain.currentSelectedSizeRecord = e.key;
                this.domain.currentSizeRecordIndex = e.component.getRowIndexByKey(e.key);
                this.changeSelectedRow();
            }
            this.valueChanged();
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && !this.domain.recordEdited) {
                this.domain.currentSelectedSizeRecord = e.key;
                this.domain.currentSizeRecordIndex = e.rowIndex;
                this.changeSelectedRow();
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.sampleMethodToSampleSizeGridContainer, self.sampleMethodToSampleSizeGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.sampleMethodToSampleSizeGridContainer, self.sampleMethodToSampleSizeGenericName, self.gridConfigList, self.vari[0]);
        };

        return gridConfig;
    }

    prevRecordSize() {
        if (this.domain.recordEdited) return;

        if (this.domain.currentSampleMethodToSampleSizeGridResults && this.domain.currentSampleMethodToSampleSizeGridResults.length > 1 && this.domain.currentSizeRecordIndex > 0) {
            this.domain.currentSizeRecordIndex--;
            this.setRecord(this.domain.currentSampleMethodToSampleSizeGridResults[this.domain.currentSizeRecordIndex]);
        }
    }

    nextRecordSize() {
        if (this.domain.recordEdited) return;

        if (this.domain.currentSampleMethodToSampleSizeGridResults && this.domain.currentSampleMethodToSampleSizeGridResults.length > 1 && this.domain.currentSizeRecordIndex < this.domain.currentSampleMethodToSampleSizeGridResults.length - 1) {
            this.domain.currentSizeRecordIndex++;
            this.setRecord(this.domain.currentSampleMethodToSampleSizeGridResults[this.domain.currentSizeRecordIndex]);
        }
    }

    firstRecordSize() {
        if (this.domain.recordEdited) return;

        if (this.domain.currentSampleMethodToSampleSizeGridResults && this.domain.currentSampleMethodToSampleSizeGridResults.length > 1) {
            this.domain.currentSizeRecordIndex = 0;
            this.setRecord(this.domain.currentSampleMethodToSampleSizeGridResults[this.domain.currentSizeRecordIndex]);
        }
    }

    lastRecordSize() {
        if (this.domain.recordEdited) return;

        if (this.domain.currentSampleMethodToSampleSizeGridResults && this.domain.currentSampleMethodToSampleSizeGridResults.length > 1) {
            this.domain.currentSizeRecordIndex = this.domain.currentSampleMethodToSampleSizeGridResults.length - 1;
            this.setRecord(this.domain.currentSampleMethodToSampleSizeGridResults[this.domain.currentSizeRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedSizeRecord = record;
        this.changeSelectedRow();
    }

    canAddSize() {
        return !this.domain.screenReadOnly && this.domain.saveDataDisable && ( this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.tipDefault && this.domain.currentSelectedRecord.tipDefault != 'T');
    }

    canDeleteSize() {
        return !this.domain.screenReadOnly && !this.objectIsEmpty(this.domain.currentSelectedSizeRecord) && this.domain.saveDataDisable && this.domain.currentSelectedRecord.tipDefault != 'T' && this.domain.currentSelectedSizeRecord.businessUnit == this.userData.businessUnit;
    }

    canSaveOrCancelSize() {
        return !this.domain.screenReadOnly && !this.domain.saveDataDisable && ( this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.tipDefault && this.domain.currentSelectedRecord.tipDefault != 'T') && this.domain.currentSelectedSizeRecord && this.domain.currentSelectedSizeRecord.businessUnit == this.userData.businessUnit;
    }

    allowNextSize() {
        return this.domain.saveDataDisable && this.domain.currentSampleMethodToSampleSizeGridResults.length && this.domain.currentSizeRecordIndex != this.domain.currentSampleMethodToSampleSizeGridResults.length - 1;
    }

    allowPrevSize() {
        return this.domain.saveDataDisable && this.domain.currentSampleMethodToSampleSizeGridResults.length && this.domain.currentSizeRecordIndex;
    }

    openDeleteConfirmModal() {
        this.messageDialogBoxService.show(this.vari[0].DELETE_SELECTED_SAMPLE_METHOD_RECORD, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(option => {
            if (option == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteSelectedRecordSize();
            }
        });
    }

    deleteSelectedRecordSize() {
        let params = {
            "aqlSample":    this.domain.currentSelectedSizeRecord,
            "planCode":     this.domain.currentSelectedRecord.planCode,
            "isNew":        false,
            "businessUnit": this.userData.businessUnit
        };
        params.aqlSample.rStatus = 'I';

        this.sampleMethodToSampleSizeFormViewService.sampleMethodToSampleSizeSaveOrUpdate(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.originalSizeGridData = data.aqlSampleList;
                this.domain.sampleMethodToSampleSizeListData = angular.copy(this.domain.originalSizeGridData);
                this.loadGridData();
                if (this.domain.currentSizeRecordIndex > 0) {
                    this.domain.currentSizeRecordIndex--;
                }
                this.domain.currentSelectedSizeRecord = this.domain.currentSampleMethodToSampleSizeGridResults[this.domain.currentSizeRecordIndex];
                this.clearDomainFlags();
            }
        });
    }

    createNewSampleMethodToSampleSize() {
        let newRecord = {
            "planCode":       this.domain.currentSelectedRecord.planCode,
            "aql":            null,
            "sampleCode":     null,
            "sampleSize":     null,
            "rejectQty":      null,
            "samplePlanType": 'A',
            "revisedBy":      null,
            "dateRevised":    null,
            "tipDefault":     'F',
            "rStatus":        'A',
            "businessUnit":   this.userData.businessUnit
        };
        this.domain.recordEdited = true;
        this.domain.newRecord = true;
        this.domain.saveDataDisable = false;
        this.domain.sampleMethodToSampleSizeListData.push(newRecord);
        this.domain.currentSelectedSizeRecord = newRecord;
        this.loadGridData();
        this.timeout(() => {
            this.domain.currentSizeRecordIndex = this.domain.currentSampleMethodToSampleSizeGridResults.indexOf(this.domain.currentSelectedSizeRecord);
            getGridInstance(this.sampleMethodToSampleSizeGridContainer).selectRows(newRecord, false);
        }, 0);
    }

    cancelChangesSize() {
        this.clearDomainFlags();
        this.domain.sampleMethodToSampleSizeListData = angular.copy(this.domain.originalSizeGridData);
        this.currentSelectedSizeRecord = {};
        this.currentSizeRecordIndex = 0;
        this.loadGridData();
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.saveDataDisable = true;
    }

    saveChangesSize() {
        this.saveData();
    }

    valueChanged() {
        super.recordIsEdited();
    }

    saveData() {
        let params = {
            "aqlSample":    this.domain.currentSelectedSizeRecord,
            "planCode":     this.domain.currentSelectedRecord.planCode,
            "isNew":        this.domain.newRecord,
            "businessUnit": this.userData.businessUnit
        };

        this.sampleMethodToSampleSizeFormViewService.sampleMethodToSampleSizeSaveOrUpdate(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    let index = this.domain.currentSampleMethodToSampleSizeGridResults.indexOf(this.domain.currentSelectedSizeRecord);
                    if (data.message == "PLEASE_ENTER_AN_AQL_BEFORE_CONTINUING" ||
                       data.message == "A_DUPLICATE_AQL_LOT_QUANTITY_CODE_COMBINATION_ALREADY_EXISTS_PLEASE_REENTER") {
                        getGridInstance(this.sampleMethodToSampleSizeGridContainer).editCell(index, 'aql');
                    } else if (data.message == "PLEASE_ENTER_A_LOT_QUANTITY_CODE_BEFORE_CONTINUING") {
                        getGridInstance(this.sampleMethodToSampleSizeGridContainer).editCell(index, 'sampleCode');
                    }
                });
            } else {
                this.domain.originalSizeGridData = data.aqlSampleList;
                this.domain.sampleMethodToSampleSizeListData = angular.copy(this.domain.originalSizeGridData);
                this.loadGridData();
                this.domain.currentSelectedSizeRecord = this.domain.currentSampleMethodToSampleSizeGridResults[this.domain.currentSizeRecordIndex];
                this.timeout(() => {
                    this.clearDomainFlags();
                }, 0);
            }
        });
    }
}

export default SampleMethodToSampleSizeFormViewController;
