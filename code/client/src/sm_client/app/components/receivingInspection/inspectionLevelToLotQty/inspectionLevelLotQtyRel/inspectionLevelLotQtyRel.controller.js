// LINT_TAG 856182E6054FD45EDBA39BEB7B8F5CB4F9F62DB79DDFE22D495C9E4B450D2373
'use strict';
import $log from 'hlog';
import InspectionLevelToLotQtyController from '../inspectionLevelToLotQty.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridSelectRows, gridSaveEditData, gridGetRowIndexByKey, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';
import { openCommonCriteriaFindForm } from '../../../common/commonCriteriaFindForm/commonCriteriaFindForm.controller';

class InspectionLevelLotQtyRelController extends InspectionLevelToLotQtyController {
    constructor(riinspectionLevelToLotQtyService, riinspectionLevelLotQtyRelService, dataService, $state, riinspectionLevelToLotQtyDomain, $stateParams, $q, $scope, $compile, messageDialogBoxService, $timeout) {
        super('riinspectionLevelLotQtyRel', riinspectionLevelToLotQtyService, dataService, $state, riinspectionLevelToLotQtyDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        // super.activate();
        this.inspectionLevelLotQtyRelListGridContainer = 'riinspectionLevelLotQtyRelListGridContainer';
        this.dataService = dataService;
        this.isScreenReadOnly = false;
        this.$compile = $compile;
        this.scope = $scope;
        this.inspectionLevelLotQtyRelService = riinspectionLevelLotQtyRelService;
        this.domain = riinspectionLevelToLotQtyDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        if ($stateParams && $stateParams.accessType && $stateParams.accessType == "V") {
            this.isScreenReadOnly = true;
        }
        this.originalGridData = [];
        this.domain.inspectionLevelLotQtyRelGridData = [];
        this.refreshMapSource();
        this.inspectionLevelLotQtyRelListGridConfig = this.getLotQtyRelCurrentGridConfig(this);
        this.gridcanupdate = !this.isScreenReadOnly;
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
            "store":    this.domain.inspectionLevelLotQtyRelGridData.slice(),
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
            "allowUpdating": true,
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

            if (this.domain.inspectionLevelLotQtyRelGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                let lastSelectedRow = self.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.inspectionLevelRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.inspectionLevelRowData) {
                        this.currentSelectedRecord = self.inspectionLevelRowData;
                        this.currentSelectedRecordOriginalData = angular.copy(this.currentSelectedRecord);
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.domain.mapSource.filter(filter ? filter : null);
                self.domain.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.inspectionLevelGridResults = self.domain.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.domain.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.inspectionLevelGridResults = items;
                            if (!self.domain.firstLoad) {
                                let newCurrentRecordIndex = items.indexOf(self.currentSelectedRecord);
                                if (newCurrentRecordIndex === -1) {
                                    self.domain.currentRecordIndex = 0;
                                    self.setRecord(self.domain.inspectionLevelGridResults[self.domain.currentRecordIndex]);
                                    self.changeSelectedRow();
                                }
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.inspectionLevelLotQtyRelListGridContainer, self.inspectionLevelListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.inspectionLevelLotQtyRelListGridContainer, self.inspectionLevelListGenericName, self.inspectionLevelLotQtyRelListGridConfig, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (!this.domain.relationDataEdited || this.currentSelectedRecord == e.data) {
                this.currentSelectedRecord = e.data;
                this.currentSelectedRecordOriginalData = angular.copy(this.currentSelectedRecord);
                this.domain.currentRecordIndex = this.domain.inspectionLevelGridResults.indexOf(e.data);
            }
            this.changeSelectedRow();
        };
        gridConfig.onCellClick = (e) => {
            if (!this.domain.relationDataEdited || this.currentSelectedRecord == e.data) {
                this.currentSelectedRecord = e.data;
                this.currentSelectedRecordOriginalData = angular.copy(this.currentSelectedRecord);
                this.domain.currentRecordIndex = this.domain.inspectionLevelGridResults.indexOf(e.data);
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
            }
            if (this.currentSelectedRecord != e.data && this.domain.relationDataEdited) {
                e.cancel = true;
            } else {
                this.currentSelectedRecord = e.data;
                this.changeSelectedRow();
                e.cancel = false;
            }
        };
        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);
            if (e.dataField == "codeLetter") {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.codeLetter = args.value;
                    self.domain.relationDataEdited = true;
                };
            }
            if (e.dataField == "lotSize") {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.lotSize = args.value;
                    self.domain.relationDataEdited = true;
                };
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
            "codeLetter":      '',
            "rStatus":         'A',
            "businessUnit":    this.userData.businessUnit,
            "tipDefault":      'F',
            "inspectionLevel": this.domain.currentSelectedRecord.inspectionLevel
        };
        this.domain.inspectionLevelLotQtyRelGridData.push(newRecord);
        this.currentSelectedRecord = newRecord;
        this.domain.newRecord = true;
        this.domain.relationDataEdited = true;
        this.refreshMapSource();
        this.changeSelectedRow();
    }

    saveInspectionLevelToLotQtyRel() {
        let params = {
            "sampleLetter":    this.currentSelectedRecord,
            "inspectionLevel": this.domain.currentSelectedRecord.inspectionLevel,
            "isNew":           this.domain.newRecord,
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

    openDeleteConfirmationModal() {
        let warningMessage = this.vari[0].DELETE_REC_YES_NO;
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
        this.domain.inspectionLevelLotQtyRelGridData = angular.copy(this.originalGridData);
        this.domain.relationDataEdited = false;
    }
}

export default InspectionLevelLotQtyRelController;