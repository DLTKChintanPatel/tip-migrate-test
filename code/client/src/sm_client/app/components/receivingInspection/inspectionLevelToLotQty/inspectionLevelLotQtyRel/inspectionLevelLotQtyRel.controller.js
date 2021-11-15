// LINT_TAG 59AB63A794E77DFA0EBC29001C1E13EEC1DEA98FAD5F77F2289ECD4E0F80D0CC
'use strict';
import $log from 'hlog';
import InspectionLevelToLotQtyController from '../inspectionLevelToLotQty.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridSelectRows, gridSaveEditData, gridGetRowIndexByKey, getToolBarConfig, initGridStateStoring, getAllSortOptions } from '../../../grid/grid.controller';
import { openCommonCriteriaFindForm } from '../../../common/commonCriteriaFindForm/commonCriteriaFindForm.controller';

class InspectionLevelLotQtyRelController extends InspectionLevelToLotQtyController {
    constructor(riinspectionLevelToLotQtyService, riinspectionLevelLotQtyRelService, dataService, $state, riinspectionLevelToLotQtyDomain, $stateParams, $q, $scope, $compile, messageDialogBoxService, $timeout) {
        super('riinspectionLevelLotQtyRel', riinspectionLevelToLotQtyService, dataService, $state, riinspectionLevelToLotQtyDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        // super.activate();
        this.inspectionLevelLotQtyRelListGridContainer = 'riinspectionLevelLotQtyRelListGridContainer';
        this.inspectionLevelLotQtyRelListGenericName = 'riinspectionLevelLotQtyRelGenericName';
        this.dataService = dataService;
        this.isScreenReadOnly = false;
        this.$compile = $compile;
        this.scope = $scope;
        this.inspectionLevelLotQtyRelService = riinspectionLevelLotQtyRelService;
        this.domain = riinspectionLevelToLotQtyDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.originalGridData = [];
        this.domain.inspectionLevelLotQtyRelGridData = [];
        this.gridcanupdate = !this.domain.isScreenReadOnly;
        this.refreshMapSource();
        this.inspectionLevelLotQtyRelListGridConfig = this.getLotQtyRelCurrentGridConfig(this);
        this.domain.relationDataEdited = false;
        this.loadLotQtyRelList();
        var self = this;
        $scope.$on('INSPECTION_LEVEL_RECORD_CHANGED', function(event, arg) {
            self.loadLotQtyRelList();
        });
    }

    loadLotQtyRelList() {
        if (this.domain.currentSelectedRecord) {
            const params = {
                "inspectionLevel": this.domain.currentSelectedRecord.inspectionLevel,
                "businessUnit":    this.userData.businessUnit
            };

            return this.inspectionLevelLotQtyRelService.getInspToLotQtyList(params).then(data => {
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] || data.message;
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.inspectionLevelLotQtyRelGridData = data.sampleLetterList;
                    this.originalGridData = angular.copy(data.sampleLetterList);
                    this.currentSelectedRecord = this.domain.inspectionLevelLotQtyRelGridData[0];
                    this.refreshMapSource();
                    getGridInstance(this.inspectionLevelLotQtyRelListGridContainer).refresh();
                    this.changeSelectedRow();
                }
            });
        }
    }

    refreshMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.originalGridData.slice(),
            "paginate": false
        });
    }

    getLotQtyRelCurrentGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.inspectionLevelLotQtyRelService.getLotQtyRelCurrentGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": this.gridcanupdate,
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.inspectionLevelLotQtyRelListGridContainer);

            if (this.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = getAllSortOptions(dataGrid);
                let lastSelectedRow = self.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && self.objectIsEmpty(lastSelectedRow)) {
                    e.component.selectRowsByIndexes(0);
                    self.inspectionLevelRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.inspectionLevelRowData) {
                        this.currentSelectedRecord = self.inspectionLevelRowData;
                        this.currentSelectedRecordOriginalData = angular.copy(this.currentSelectedRecord);
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.inspectionLevelLotQtyRelGridData = self.mapSource.store()._array;

                if (filter || sortOptions || self.isFilteredOrSorted) {
                    self.isFilteredOrSorted = filter || sortOptions;
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.inspectionLevelLotQtyRelGridData = items;
                            if (!self.domain.firstLoad) {
                                let newCurrentRecordIndex = items.indexOf(self.currentSelectedRecord);
                                if (newCurrentRecordIndex === -1) {
                                    self.domain.currentLotQtyRelIndex = 0;
                                    self.setLotQtyRelRecord(self.domain.inspectionLevelLotQtyRelGridData[self.domain.currentLotQtyRelIndex]);
                                    self.changeSelectedRow();
                                } else {
                                    self.domain.currentLotQtyRelIndex = newCurrentRecordIndex;
                                }
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.inspectionLevelLotQtyRelListGridContainer, self.inspectionLevelLotQtyRelListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.inspectionLevelLotQtyRelListGridContainer, self.inspectionLevelLotQtyRelListGenericName, self.inspectionLevelLotQtyRelListGridConfig, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (!this.domain.relationDataEdited || this.currentSelectedRecord == e.data) {
                    this.currentSelectedRecord = e.data;
                    this.currentSelectedRecordOriginalData = angular.copy(this.currentSelectedRecord);
                    this.domain.currentLotQtyRelIndex = this.domain.inspectionLevelLotQtyRelGridData.indexOf(e.data);
                }
                this.changeSelectedRow();
            }
        };
        gridConfig.onCellClick = (e) => {
            if (!this.domain.relationDataEdited || this.currentSelectedRecord == e.data) {
                this.currentSelectedRecord = e.data;
                this.currentSelectedRecordOriginalData = angular.copy(this.currentSelectedRecord);
                this.domain.currentLotQtyRelIndex = this.domain.inspectionLevelLotQtyRelGridData.indexOf(e.data);
            }
            this.changeSelectedRow();
        };
        // gridConfig['onSelectionChanged'] = (e) => {
        //     $log.info('onSelectionChanged', e);
        //     if (!this.currentSelectedRecord) {
        //         this.currentSelectedRecord = e.selectedRowsData[0];
        //     } else if (this.domain.relationDataEdited) {
        //         this.changeSelectedRow();
        //     }
        // }

        gridConfig.onEditingStart = e => {
            if (this.currentSelectedRecord.tipDefault === 'T') {
                e.cancel = true;
            } else if ((JSON.stringify(this.currentSelectedRecord) !== JSON.stringify( e.data)) && this.domain.relationDataEdited) {
                e.cancel = true;
            } else {
                this.currentSelectedRecord = e.data;
                this.changeSelectedRow();
                e.cancel = false;
            }
        };
        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);
            if (e.parentType == 'dataRow') {
                if (e.dataField == "codeLetter") {
                    e.editorOptions.onValueChanged = function (args) {
                        $log.info('onValueChanged', args);
                        e.row.data.codeLetter = args.value;
                        self.domain.relationDataEdited = true;
                    };
                    e.editorOptions.maxLength = 1;
                }
                if (e.dataField == "lotSize") {
                    e.editorOptions.onValueChanged = function (args) {
                        $log.info('onValueChanged', args);
                        e.row.data.lotSize = args.value;
                        self.domain.relationDataEdited = true;
                    };
                }
            }
        };

        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.inspectionLevelLotQtyRelListGridContainer);
        dataGrid.selectRows(this.currentSelectedRecord, false);
    }

    createNew() {
        const newRecord = {
            "codeLetter":       '',
            "lotSize":          0,
            "rStatus":          'A',
            "businessUnit":     this.userData.businessUnit,
            "tipDefault":       'F',
            "inspectionLevel":  this.domain.currentSelectedRecord.inspectionLevel,
            "gSampleLettersPk": 0
        };
        this.domain.inspectionLevelLotQtyRelGridData.push(newRecord);
        this.originalGridData = angular.copy( this.domain.inspectionLevelLotQtyRelGridData);
        this.currentSelectedRecord = newRecord;

        this.domain.newRecord = true;
        this.domain.relationDataEdited = true;
        this.refreshMapSource();
       // getGridInstance(this.inspectionLevelLotQtyRelListGridContainer).refresh();
        this.changeSelectedRow();

    }

    isSameSampleLetters(oldSampleRecord, newSampleRecord) {
        return oldSampleRecord.codeLetter == newSampleRecord.codeLetter
                    && oldSampleRecord.businessUnit == newSampleRecord.businessUnit
                        && oldSampleRecord.inspectionLevel == newSampleRecord.inspectionLevel
                            && oldSampleRecord.gSampleLettersPk != newSampleRecord.gSampleLettersPk;
    }

    duplicateRecordExist() {
        let valueExist = false;
        this.originalGridData.forEach((data) => {
            valueExist = valueExist || this.isSameSampleLetters(data, this.currentSelectedRecord);
        });
        return valueExist;
    }

    saveInspectionLevelToLotQtyRel() {
        let params = {
            "sampleLetter":    this.currentSelectedRecord,
            "inspectionLevel": this.domain.currentSelectedRecord.inspectionLevel,
            "isNew":           this.domain.newRecord,
            "useHistory":      this.useHistory ? this.useHistory : false,
            "businessUnit":    this.userData.businessUnit
        };
        if (this.duplicateRecordExist()) {
            this.warningMessage = this.getVariMessage("DUPLICATE_LOT_EXIST");
            this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        this.inspectionLevelLotQtyRelService.inspToLotQtySaveOrUpdate(params).then(data =>{
            if (data.message) {
                if (data.message == 'DUPLICATE_LOT_EXISTS_REACTIVATE') {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then ((response) => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.useHistory = true;
                            this.saveInspectionLevelToLotQtyRel();
                        } else {
                            this.useHistory = false;
                        }
                    });
                } else {
                    this.warningMessage = this.vari[0][data.message] || data.message;
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            } else {
                this.domain.relationDataEdited = false;
                this.domain.newRecord = false;
                this.domain.inspectionLevelLotQtyRelGridData = data.sampleLetterList;
                this.originalGridData = angular.copy(data.sampleLetterList);
                this.currentSelectedRecord = this.domain.inspectionLevelLotQtyRelGridData[0];
                this.refreshMapSource();
                getGridInstance(this.inspectionLevelLotQtyRelListGridContainer).refresh();
                this.changeSelectedRow();
                this.useHistory = false;
            }
        });
    }

    openDeleteConfirmationModal() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    if (this.domain.newRecord) {
                        this.domain.inspectionLevelLotQtyRelGridData.splice(this.domain.inspectionLevelLotQtyRelGridData.indexOf(this.currentSelectedRecord), 1);
                        if (this.domain.inspectionLevelLotQtyRelGridData.length) {
                            this.currentSelectedRecord = this.domain.inspectionLevelLotQtyRelGridData[0];
                            this.refreshMapSource();
                            getGridInstance(this.inspectionLevelLotQtyRelListGridContainer).refresh();
                            this.changeSelectedRow();
                        }
                    } else {
                        this.deactivateLotQtyRel();
                    }
                }
            });
    }

    deactivateLotQtyRel() {
        let sampleLetter = angular.copy(this.currentSelectedRecord);
        sampleLetter.rStatus = 'I';
        let params = {
            "sampleLetter":    sampleLetter,
            "inspectionLevel": this.domain.currentSelectedRecord.inspectionLevel,
            "isNew":           false,
            "useHistory":      false,
            "businessUnit":    this.userData.businessUnit,
        };
        this.inspectionLevelLotQtyRelService.inspToLotQtySaveOrUpdate(params).then(data =>{
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] || data.message;
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.relationDataEdited = false;
                this.domain.inspectionLevelLotQtyRelGridData = data.sampleLetterList;
                this.originalGridData = angular.copy(data.sampleLetterList);
                this.currentSelectedRecord = this.domain.inspectionLevelLotQtyRelGridData[0];
                this.refreshMapSource();
                getGridInstance(this.inspectionLevelLotQtyRelListGridContainer).refresh();
                this.changeSelectedRow();
            }
        });
    }

    rowCancelChanges() {
        //this.domain.inspectionLevelLotQtyRelGridData = angular.copy(this.originalGridData);
        this.domain.relationDataEdited = false;
        this.loadLotQtyRelList();
    }

    setLotQtyRelRecord(record) {
        this.currentSelectedRecord = record;
        this.currentSelectedRecordOriginalData = angular.copy(this.currentSelectedRecord);
    }
}

export default InspectionLevelLotQtyRelController;
