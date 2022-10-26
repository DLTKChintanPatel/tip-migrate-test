// LINT_TAG 46F526EFB975DCA813BE567A2C1A1BFC24DCA95EA4886F98299E51C6EBDBA4E8
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import TraceableBOMController from '../traceableBOM.controller';
import GridController from './../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick,
    getAllSortOptions
} from './../../../grid/grid.controller';
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../../attachmentBar/attachmentBar';

class TraceableBOMLowerRelController extends TraceableBOMController {
    constructor(traceableBOMLowerRelService, traceableBOMService, dataService, $state, traceablebomdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService, $compile) {
        super('traceableBOMLowerRel', traceableBOMService, dataService, traceablebomdomain, $state, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService);
        let self = this;
        this.scope = $scope;
        this.$compile = $compile;
        this.parentScope = $scope.$parent.$parent;
        this.timeout = $timeout;
        this.domain = traceablebomdomain;
        this.stateName = $state.current.name;
        this.dataService = dataService;
        this.state = $state;
        this.stateParams = $stateParams;
        this.location = $location;
        this.traceableBOMService = traceableBOMService;
        this.traceableBOMLowerRelService = traceableBOMLowerRelService;
        this.traceableBOMLowerRelGridContainer = this.enums.TRACEABLE_BOM_LOWER_REL_GRID_CONTAINER;
        this.traceableBOMLowerRelGenericName = this.enums.TRACEABLE_BOM_LOWER_REL_GRID_GENERIC_NAME;
        this.userData = this.dataService.getUser().getUserData();
        this.domain.lowerRelSaveDeleteEnabled = true;
        this.isFilteredOrSorted = false;
        this.domain.lowerRelDataEdited = false;

        // $('#ulCommentsMemo').attr('contenteditable', false);

        $scope.$on('tip:logout', () => {
            $log.info("traceableBOMLowerRel tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
        $scope.$on('TRACEABLE_BOM_LOWER_CHANGED', () => {
            this.isFilteredOrSorted = true;
            this.loadMapSource();
            this.initAttachmentBars();
            getGridInstance(this.traceableBOMLowerRelGridContainer).refresh();
        });
        this.initAttachmentBars();
        this.loadMapSource();
        super.activate();
        this.loadData();
    }

    loadData() {
        this.traceableBOMLowerRelGridConfig = this.getTraceableBOMLowerRelGridConfig(this);
    }

    loadMapSource() {
        this.domain.currentSelectedLowerRecord = null;
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.traceableBOMLowerRelGridData ? this.domain.traceableBOMLowerRelGridData.slice() : [],
            "paginate": false
        });
        this.domain.traceableBOMLowerGridResults = this.mapSource.store()._array.slice();
        this.firstLoad = true;
        this.sortOptions = null;
        this.filter = null;
    }

    setRecord(record) {
        this.domain.currentSelectedLowerRecord = record;
        this.changeSelectedRow();
    }

    firstRecord() {
        if (this.domain.traceableBOMLowerGridResults && this.domain.traceableBOMLowerGridResults.length > 1) {
            this.domain.currentRecordLowerIndex = 0;
            this.setRecord(this.domain.traceableBOMLowerGridResults[this.domain.currentRecordLowerIndex]);
        }
    }

    prevRecord() {
        if (this.domain.traceableBOMLowerGridResults && this.domain.traceableBOMLowerGridResults.length > 1 && this.domain.currentRecordLowerIndex > 0) {
            this.domain.currentRecordLowerIndex--;
            this.setRecord(this.domain.traceableBOMLowerGridResults[this.domain.currentRecordLowerIndex]);
        }
    }

    nextRecord() {
        if (this.domain.traceableBOMLowerGridResults && this.domain.traceableBOMLowerGridResults.length > 1 && this.domain.currentRecordLowerIndex < this.domain.traceableBOMLowerGridResults.length - 1) {
            this.domain.currentRecordLowerIndex++;
            this.setRecord(this.domain.traceableBOMLowerGridResults[this.domain.currentRecordLowerIndex]);
        }
    }

    lastRecord() {
        if (this.domain.traceableBOMLowerGridResults && this.domain.traceableBOMLowerGridResults.length > 1) {
            this.domain.currentRecordLowerIndex = this.domain.traceableBOMLowerGridResults.length - 1;
            this.setRecord(this.domain.traceableBOMLowerGridResults[this.domain.currentRecordLowerIndex]);
        }
    }

    getTraceableBOMLowerRelGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.traceableBOMLowerRelService.getTraceableBOMLowerRelGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.editing = {
            "mode": "cell",
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 6
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            e.component.beginUpdate();
            $log.info('onContentReady');
            superOnContentReady(e);

            if (self.firstLoad) {
                self.firstLoad = false;
                if (!lodash.isEqual(self.domain.lowerLevelGridSettings, {})) {
                    self.domain.lowerLevelGridSettings.selectedRowKeys = [];
                    e.component.state(self.domain.lowerLevelGridSettings);
                }
                let selectedKeys = e.component.getSelectedRowKeys();
                if (selectedKeys.length == 0 && !self.domain.currentSelectedLowerRecord) {
                    self.domain.currentSelectedLowerRecord = self.domain.traceableBOMLowerGridResults[0];
                    if (self.commentsAttachSettings && self.domain.currentSelectedLowerRecord) {
                        self.commentsAttachSettings.attachmentGrp = self.domain.currentSelectedLowerRecord.attachmentGrp;
                    } else if (self.commentsAttachSettings) {
                        self.commentsAttachSettings.attachmentGrp = 0;
                    }
                }
                self.domain.currentTraceElementStatusRecordIndex = self.domain.traceableBOMLowerGridResults.indexOf(self.domain.currentSelectedLowerRecord);
                if (self.domain.currentTraceElementStatusRecordIndex >= 0) {
                    self.changeSelectedRow();
                }
            }

            let newFilter = e.component.getCombinedFilter();
            let newSortOptions = getAllSortOptions(e.component);

            let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);

            if (isFilterOrSortChanged) {
                self.filter = newFilter;
                self.sortOptions = newSortOptions;
                self.mapSource.filter(self.filter ? self.filter : null);
                self.mapSource.sort(self.sortOptions ? self.sortOptions : null);

                self.domain.traceableBOMLowerGridResults = self.mapSource.store()._array.slice();

                if (self.filter || self.sortOptions) {
                    self.mapSource.load().done((items) => {
                        $log.info('My filtered datasource', items);
                        self.domain.traceableBOMLowerGridResults = items;
                        self.setRecordAfterSortOrFilterChanged();
                    });
                } else {
                    self.setRecordAfterSortOrFilterChanged();
                }
            }
            self.domain.lowerLevelGridSettings = e.component.state();
            e.component.endUpdate();
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.traceableBOMLowerRelGridContainer, self.traceableBOMLowerRelGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.traceableBOMLowerRelGridContainer, self.traceableBOMLowerRelGenericName,
                self.gridConfigList, self.vari[0], false, gridConfig.columns);
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            // saveAttachmentBars(this.domain.lowerAttachmentBarSettings).then(() => {
            if (this.domain.lowerRelSaveDeleteEnabled && e.selectedRowsData[0]) {
                this.domain.currentSelectedLowerRecord = e.selectedRowsData[0];
                this.domain.currentRecordLowerIndex = this.domain.traceableBOMLowerGridResults.indexOf(this.domain.currentSelectedLowerRecord);
                this.orgSelectRowStatus = angular.copy(e.selectedRowsData[0]);
                if (this.commentsAttachSettings && this.domain.currentSelectedLowerRecord) {
                    this.commentsAttachSettings.attachmentGrp = this.domain.currentSelectedLowerRecord.attachmentGrp;
                } else if (this.commentsAttachSettings) {
                    this.commentsAttachSettings.attachmentGrp = 0;
                }
                this.commentsAttachSettings.isViewOnly = this.lowerCommentsDisabled();
                this.loadLlMemoText();
            } else if (!this.objectIsEmpty(this.domain.currentSelectedLowerRecord)) {
                e.component.selectRows(this.domain.currentSelectedLowerRecord, false);
            }
            // e.component.repaint();
            // });
        };
        gridConfig.onCellClick = (e) => {
            if (self.domain.lowerRelSaveDeleteEnabled) {
                e.component.selectRows(e.data, false);
            } else {
                e.component.selectRows(self.domain.currentSelectedLowerRecord, false);
                e.cancel = true;
            }
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'llPartNumber' || col.dataField === 'phantomNextAssembly') {
                    const lookupMethodMap = {
                        "llPartNumber":        'lookupPartNumber',
                        "phantomNextAssembly": 'lookupPhantomNextAssembly'
                    };
                    col.cellTemplate = (container, options) => {
                        if (options.data[col.dataField]) {
                            container.append(`${options.data[col.dataField]} `);
                        } else {
                            container.append(`${""} `);
                        }
                        container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-hide="vm.domain.isScreenReadOnly || vm.domain.currentSelectedLowerRecord.businessUnit != vm.userData.businessUnit" ng-click="vm.${lookupMethodMap[col.dataField]}(${options.rowIndex})"></i>`)(self.scope));
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data[col.dataField],
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                    self.domain.lowerRelSaveDeleteEnabled = false;
                                    // self.domain.lowerRelDataEdited = false;
                                    if (col.dataField === 'llPartNumber') {
                                        let params = {
                                            "partNumber":   e.value,
                                            "businessUnit": self.userData.businessUnit
                                        };
                                        self.traceableBOMLowerRelService.getPartData(params).then(data => {
                                            if (data.message) {
                                                self.warningMessage = self.vari[0][message] ? self.vari[0][message] : message;
                                                angular.element('#warningMessageTcDetail').modal('show');
                                                console.log(data.message);
                                            } else {
                                                if (data.itemMaster) {
                                                    self.populatePartNumberFields(options.data, data.itemMaster);
                                                }
                                            }
                                        });
                                    }
                                }
                            });
                        $(cellElement).css("position", "relative");
                        let template = "";
                        template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-hide="vm.domain.isScreenReadOnly || vm.domain.currentSelectedLowerRecord.businessUnit != vm.userData.businessUnit" ng-click="vm.${lookupMethodMap[col.dataField]}(${options.rowIndex})">`;
                        template += `</i>`;
                        cellElement.append(self.$compile(template)(self.scope));
                    };
                }
            });
        };
        gridConfig.onRowUpdated = (e) => {
            // self.domain.lowerRelDataEdited = false;
            self.domain.lowerRelSaveDeleteEnabled = false;
        };
        gridConfig.onEditingStart = (e) => {
            if (this.traceableOnly) {
                e.cancel = true;
            } else if (!this.domain.lowerRelSaveDeleteEnabled) {
                if ((e.data != this.domain.currentSelectedLowerRecord) &&
                        !(this.domain.currentSelectedLowerRecord && e.data.llsn &&
                          this.domain.currentSelectedLowerRecord.llsn && e.data.llsn == this.domain.currentSelectedLowerRecord.llsn)) {
                    e.cancel = true;
                }
            } else {
                this.domain.currentSelectedLowerRecord = e.data;
            }
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            e.editorOptions.onValueChanged = function (args) {
                // 40219 - remove sub step order validation and allow null.
                // if (e.dataField == 'stepOrder') {
                //     if (args.value != null) {
                //         if (e.row.data.stepOrder === null || e.row.data.stepOrderSub === undefined) {
                //             e.row.data.stepOrderSub = 1;
                //         }
                //     } else {
                //         e.row.data.stepOrderSub = null;
                //     }
                // }
                self.domain.lowerRelSaveDeleteEnabled = false;
                // self.domain.lowerRelDataEdited = false;
                e.row.data[e.dataField] = args.value;
            };
        };

        return gridConfig;
    }

    lookupPartNumber(rowIndex) {
        let proceed = true;
        let current = this.domain.traceableBOMLowerGridResults[rowIndex];
        if (!this.domain.lowerRelSaveDeleteEnabled) {
            if ((current != this.domain.currentSelectedLowerRecord) &&
                    !(this.domain.currentSelectedLowerRecord && current && current.llsn &&
                        this.domain.currentSelectedLowerRecord.llsn && current.llsn == this.domain.currentSelectedLowerRecord.llsn)) {
                proceed = false;
            }
        }
        if (proceed) {
            this.rowIndex = rowIndex;
            this.partFindDataField = 'llPartNumber';
            openPartNumberFindForm(this, true);
        }
    }

    lookupPhantomNextAssembly(rowIndex) {
        let proceed = true;
        let current = this.domain.traceableBOMLowerGridResults[rowIndex];
        if (!this.domain.lowerRelSaveDeleteEnabled) {
            if ((current != this.domain.currentSelectedLowerRecord) &&
                    !(this.domain.currentSelectedLowerRecord && current && current.llsn &&
                        this.domain.currentSelectedLowerRecord.llsn && current.llsn == this.domain.currentSelectedLowerRecord.llsn)) {
                proceed = false;
            }
        }
        if (proceed) {
            this.rowIndex = rowIndex;
            this.partFindDataField = 'phantomNextAssembly';
            openPartNumberFindForm(this, true);
        }
    }

    partNumberFindFormGridClickOK([ row ]) {
        angular.element('#partNumberQuery').modal('hide');
        if (row) {
            let target = this.domain.traceableBOMLowerGridResults[this.rowIndex];
            if (target) {
                if (this.partFindDataField === 'llPartNumber') {
                    this.populatePartNumberFields(target, row);
                } else if (this.partFindDataField === 'phantomNextAssembly') {
                    target.phantomNextAssembly = row.partNumber;
                }
                this.domain.currentSelectedLowerRecord = target;
                this.domain.currentRecordLowerIndex = this.domain.traceableBOMLowerGridResults.indexOf(target);
                // this.domain.lowerRelDataEdited = false;
                this.domain.lowerRelSaveDeleteEnabled = false;
            }
        }
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.traceableBOMLowerRelGridContainer);
        dataGrid.selectRows( this.domain.currentSelectedLowerRecord, false ).then(()=>{
            this.timeout(()=> {
                this.scrollToSelectedListRow(dataGrid, this.domain.currentRecordLowerIndex);
                if (this.commentsAttachSettings && this.domain.currentSelectedLowerRecord) {
                    this.commentsAttachSettings.attachmentGrp = this.domain.currentSelectedLowerRecord.attachmentGrp || 0;
                } else if (this.commentsAttachSettings) {
                    this.commentsAttachSettings.attachmentGrp = 0;
                }
            }, 100);
        });
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentRecordLowerIndex = this.domain.traceableBOMLowerGridResults.indexOf(this.domain.currentSelectedLowerRecord);
        if (this.domain.currentRecordLowerIndex == -1) {
            if (this.domain.traceableBOMLowerGridResults.length > 0) {
                this.domain.currentRecordLowerIndex = 0;
                this.domain.currentSelectedLowerRecord = this.domain.traceableBOMLowerGridResults[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.changeSelectedRow();
    }

    clearGridSelection() {
        this.domain.currentRecordLowerIndex = -1;
        this.domain.currentSelectedLowerRecord = null;
        let dataGrid = getGridInstance(this.traceElementStatusListGridContainer);
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    initAttachmentBars() {
        this.commentsAttachSettings = {
            "isViewOnly":          this.lowerCommentsDisabled(),
            "moduleType":          "SN",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars(this.commentsAttachSettings);
        this.domain.lowerAttachmentBarSettings = [ this.commentsAttachSettings ];
    }

    /**
     * This method is used to configure and setup attachment bars
     */
    setupAttachBars(settings) {
        let user = this.getUser();
        let userData = user.getUserData();
        settings.canInsertAttachment = (userData.businessUnitObj.attachmentInsert == "T");
        settings.maxAttachmentSize = userData.setupObj.maxAttachmentSize;
        settings.allowProprietary = (userData.consolidatedSecurityGroup.allowProprietaryAttachments == "T");
        settings.canShowProprietary = (userData.businessUnitObj.proprietaryAttachments == "T");
        settings.businessUnit = userData.businessUnit;
    }

    newRecord() {
        if (this.domain && this.domain.traceableBOMLowerRelGridData) {
            const newRecord = {
                "snBomLowerPk":               0,
                "llUlsn":                     this.domain.currentSelectedRecord.ulsn,
                "llPartNumber":               '',
                "llOrder":                    1,
                "llQuantity":                 1,
                "llComponentReleaseDate":     null,
                "llComponentRelease":         'T',
                "llComponentLnNumber":        0,
                "businessUnit":               this.userData.businessUnit,
                "traceByInventoryItemNumber": 'F'
            };
            this.domain.traceableBOMLowerRelGridData.push(newRecord);
            this.domain.traceableBOMLowerGridResults.push(newRecord);
            this.domain.currentRecordLowerIndex = this.domain.traceableBOMLowerGridResults.length - 1;
            // this.domain.lowerRelDataEdited = false;
            this.domain.lowerRelSaveDeleteEnabled = false;
            this.loadMapSource();
            this.domain.currentSelectedLowerRecord = newRecord;
            this.changeSelectedRow();
        }
    }

    deleteRecord() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    cancelAttachmentBars(this.domain.lowerAttachmentBarSettings).then(() => {
                        this.domain.traceableBOMLowerRelGridData.splice(this.domain.traceableBOMLowerRelGridData.indexOf(this.domain.currentSelectedLowerRecord),
                            1);
                        this.loadMapSource();
                        this.domain.lowerRelDataEdited = true;
                        this.domain.lowerRelSaveDeleteEnabled = true;
                    });
                }
            });
    }

    validateStepOrderSub() {
        for (let lower of this.domain.traceableBOMLowerRelGridData || []) {
            if (!this.validateStepOrderSubSingle(lower)) {
                return false;
            }
        }
        return true;
    }

    validateStepOrderSubSingle (lower) {
        if ((lower.stepOrder || lower.stepOrder === 0) && !(lower.stepOrderSub || lower.stepOrderSub === 0)) {
            let message = this.vari[0].SUB_STEP_ORDER_REQUIRED_IF_STEP_ORDER_POPULATED;
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                let grid = getGridInstance(this.traceableBOMLowerRelGridContainer);
                let data = this.domain.traceableBOMLowerRelGridData || [];
                for (let i = 0; i < data.length; i++) {
                    let lower = data[i];
                    if ((lower.stepOrder || lower.stepOrder === 0) && !(lower.stepOrderSub || lower.stepOrderSub === 0)) {
                        let rowIndex = grid.getRowIndexByKey(lower);
                        if (rowIndex != -1) {
                            grid.focus(grid.getCellElement(rowIndex, 'stepOrderSub'));
                            grid.editCell(rowIndex, "stepOrderSub");
                            break;
                        }
                    }
                }
            });
            return false;
        } else {
            return true;
        }
    }

    completeModification() {
        getGridInstance(this.traceableBOMLowerRelGridContainer).saveEditData().then(() => {
            // 40219 - remove sub step order validation and allow null.
            // if (this.validateStepOrderSub()) {
            this.scope.$emit('SAVE_SN_TRACEABLE_BOM_RECORD');
            // this.domain.lowerRelDataEdited = false;
            this.saveCurrentChange(false);
            // }
        });
    }

    cancelModification() {
        cancelAttachmentBars(this.domain.lowerAttachmentBarSettings).then(() => {
            this.domain.traceableBOMLowerRelGridData.splice(0, this.domain.traceableBOMLowerRelGridData.length, ...angular.copy(this.domain.traceableBOMLowerRelOriginalGridData));
            this.domain.lowerRelDataEdited = false;
            this.domain.lowerRelSaveDeleteEnabled = true;
            this.isFilteredOrSorted = true;
            this.loadMapSource();
            getGridInstance(this.traceableBOMLowerRelGridContainer).refresh();
        });
    }

    saveCurrentChange(enable = true) {
        saveAttachmentBars(this.domain.lowerAttachmentBarSettings).then(() => {
            if (this.domain.currentSelectedLowerRecord) {
                // 40219 - remove sub step order validation and allow null.
                // if (this.validateStepOrderSubSingle(this.currentSelectedLowerRecord)) {
                // }
                if (this.validateCureStepOrderAndSubSingle(this.domain.currentSelectedLowerRecord)) {
                    this.orgSelectRowStatus = angular.copy(this.domain.currentSelectedLowerRecord);
                    this.domain.lowerRelDataEdited = enable;
                    this.domain.lowerRelSaveDeleteEnabled = true;
                }
            } else {
                this.domain.lowerRelSaveDeleteEnabled = true;
            }
        });
    }

    validateCureStepOrderAndSubSingle (lower) {
        if ( (this.isNullOrEmpty(lower.cureStepOrder) && !this.isNullOrEmpty(lower.cureSubStepOrder)) ||
            (this.isNullOrEmpty(lower.cureSubStepOrder) && !this.isNullOrEmpty(lower.cureStepOrder)) ) {
            let message = this.getVariMessage("BOTH_CURE_STEP_AND_CURE_SUB_STEP_NEED_TO_BE_POPULATED");
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                let grid = getGridInstance(this.traceableBOMLowerRelGridContainer);
                let rowIndex = grid.getRowIndexByKey(lower);
                if (rowIndex != -1 && this.isNullOrEmpty(lower.cureStepOrder)) {
                    grid.focus(grid.getCellElement(rowIndex, 'cureStepOrder'));
                    grid.editCell(rowIndex, "cureStepOrder");
                } else if (rowIndex != -1 && this.isNullOrEmpty(lower.cureSubStepOrder)) {
                    grid.focus(grid.getCellElement(rowIndex, 'cureSubStepOrder'));
                    grid.editCell(rowIndex, "cureSubStepOrder");
                }
            });
            return false;
        } else {
            return true;
        }
    }

    cancelCurrentChange() {
        cancelAttachmentBars(this.domain.lowerAttachmentBarSettings).then(() => {
            if (this.domain.currentSelectedLowerRecord && this.domain.currentSelectedLowerRecord.snBomLowerPk === 0) {
                this.domain.traceableBOMLowerRelGridData.splice(this.domain.traceableBOMLowerRelGridData.indexOf(this.domain.currentSelectedLowerRecord),
                    1);
                this.domain.traceableBOMLowerGridResults.splice( this.domain.currentRecordLowerIndex, 1 );
            } else {
                let copiedRow = angular.copy(this.orgSelectRowStatus);
                this.domain.traceableBOMLowerRelGridData[this.domain.traceableBOMLowerRelGridData.findIndex(item => item.llsn == this.domain.currentSelectedLowerRecord.llsn)] = copiedRow;
                this.domain.currentSelectedLowerRecord = copiedRow;
            }
            this.domain.lowerRelSaveDeleteEnabled = true;
            // this.domain.lowerRelDataEdited = false;
            this.loadMapSource();
            getGridInstance(this.traceableBOMLowerRelGridContainer).refresh();
        });
    }

    filterTraceable() {
        if (!this.traceableOnly && this.domain && this.domain.traceableBOMLowerRelGridData) {
            const filteredItems = this.domain.traceableBOMLowerRelGridData.filter(itemData => {
                const traceFields = [
                    'traceBySerialNumber',
                    'traceByLotCode',
                    'traceByDateCode',
                    'traceByReceiverNumber',
                    'traceByHeatCode',
                    'traceByTraceCode',
                    'traceByWorkOrder',
                    'traceByUid',
                    'traceByShelfLife',
                    'traceByInventoryItemNumber'
                ];

                for (let traceField of traceFields) {
                    if (itemData[traceField] === 'T') {
                        return true;
                    }
                }

                return false;
            });
            this.domain.unfilteredLowerRecords = angular.copy(this.domain.traceableBOMLowerRelGridData);
            this.domain.traceableBOMLowerRelGridData = filteredItems;
        } else {
            this.domain.traceableBOMLowerRelGridData = this.domain.unfilteredLowerRecords;
        }
        this.loadMapSource();
    }

    commentAttachmentSaveEvent(attachmentGrp) {
        if (this.domain.currentSelectedLowerRecord) {
            this.domain.currentSelectedLowerRecord.attachmentGrp = attachmentGrp;
            this.domain.lowerRelSaveDeleteEnabled = false;
        }
    }

    updateMemoText() {
        this.domain.currentSelectedLowerRecord.memoTextEdited = true;
        this.domain.lowerRelSaveDeleteEnabled = false;
    }

    loadLlMemoText() {
        if (this.domain.currentSelectedLowerRecord) {
            let memoTextReqDto = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         this.domain.currentSelectedLowerRecord ? this.domain.currentSelectedLowerRecord.llCustMtsn : 0,
                "businessUnit": this.domain.currentSelectedLowerRecord.businessUnit
            };

            if (memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                return this.traceableBOMService.getMemoText(memoTextReqDto)
                    .then(data => {
                        if (data && data.memoHtml !== null && data.memoHtml !== "") {
                            this.domain.currentSelectedLowerRecord.memoText = data.memoHtml;
                        } else {
                            this.domain.currentSelectedLowerRecord.memoText = "";
                        }
                        this.domain.currentSelectedLowerRecord.memoTextEdited = false;
                    });
            } else {
                this.domain.currentSelectedLowerRecord.memoText = '';
                this.domain.currentSelectedLowerRecord.memoTextEdited = false;
            }
        }
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.updateMemoText();
                }
            });
        };
        editorConfig.readOnly = 'vm.lowerCommentsDisabled()';
        editorConfig.bindingOptions = {
            "value":    'vm.domain.currentSelectedLowerRecord.memoText',
            "readOnly": 'vm.lowerCommentsDisabled()',
            "disabled": 'false'
        };
        return editorConfig;
    }

    populatePartNumberFields (target, row) {
        const partFieldMap = {
            "llPartNumber":               row.partNumber,
            "llPnRev":                    row.partRevision,
            "partDesc":                   row.partDesc,
            "externallyManged":           row.externallyManged,
            "partCriticalityCode":        row.partCriticalityCode,
            "traceBySerialNumber":        row.traceBySerialNumber,
            "traceByDateCode":            row.traceByDateCode,
            "traceByHeatCode":            row.traceByHeatCode,
            "traceByLotCode":             row.traceByLotCode,
            "traceByReceiverNumber":      row.traceByReceiverNumber,
            "traceByShelfLife":           row.traceByShelfLife,
            "traceByTraceCode":           row.traceByTraceCode,
            "traceByUid":                 row.traceByUid,
            "traceByWorkOrder":           row.traceByWorkOrder,
            "timeControlledItem":         row.timeControlledItem,
            "lifeCycleDuration":          row.lifeCycleDuration,
            "softwareRequired":           row.softwareRequired,
            "softwareType":               row.softwareType,
            "itemType":                   row.itemType,
            "partPlanner":                row.partPlanner,
            "traceByInventoryItemNumber": row.traceByInventoryItemNumber,
            "origBusinessUnit":           row.businessUnit
        };
        Object.assign(target, partFieldMap);
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                if ((!super.getGoingToState().includes('app.traceablebom') && this.domain.recordEdited) || !this.domain.lowerRelSaveDeleteEnabled) {
                    event.preventDefault();
                    this.messageDialogBoxService.show(this.getVariMessage('SAVE_DATA_WARNING'), this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                super.cleanup();
                doLogout = false;
                break;
            case "tip:download":
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                super.cleanup();
                doLogout = false;
                break;
        }
        return doLogout;
    }

    lowerCommentsDisabled() {
        return this.domain.isScreenReadOnly || this.objectIsEmpty(this.domain.currentSelectedLowerRecord) || !this.domain.currentSelectedLowerRecord.llsn || this.domain.currentSelectedLowerRecord.businessUnit != this.userData.businessUnit;
    }
}

export default TraceableBOMLowerRelController;
