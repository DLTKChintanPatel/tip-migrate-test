// LINT_TAG 27E2056BBBBB4FA51660766FF33F1A2EF4BB23DDB965CFDF0B5065D1047664DB
'use strict';

import $log from 'hlog';
import RskTypeController from '../../rskType.controller';
import GridController from './../../../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from './../../../../../../grid/grid.controller';
import { openLocationFindForm } from '../../../../../../common/locationFindForm/locationFindForm.controller';
import { openPersonApprovalGroupModal } from '../../../../../../common/reassigneeFindForm/reassigneeFindForm.controller';

class RskTypeRelApprovalGroupController extends RskTypeController {
    constructor(rskTypeRelApprovalGroupService, dataService, $state, rskTypeDomain, $q, $scope, $timeout, $compile, rskTypeService, messageDialogBoxService) {
        super("rskTypeRelApprovalGroup", rskTypeService, dataService, $state, rskTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.rskTypeRelApprovalGroupService = rskTypeRelApprovalGroupService;
        this.gridData = [];
        this.$compile = $compile;
        this.currentRelationGridResults = [];
        this.selectedRelation = {};
        this.selectedRelationIndex = 0;
        this.isFilteredOrSorted = false;
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.findFormLoaded = {};
        this.isAddingApprovalGroupRelation = true;
        this.gridContainer = this.enums.RSK_TYPE_REL_APPROVAL_GROUP_LIST_GRID_CONTAINER;
        this.gridContainerGenericName = this.enums.RSK_TYPE_REL_APPROVAL_GROUP_LIST_GRID_GENERIC_NAME;
        this.setEditingAccess();
        this.createMapSource();
        this.loadGridData();

        this.scope.$on('RSK_TYPE_RECORD_CHANGED', (event, arg) => {
            this.setEditingAccess();
            this.loadGridData();
        });
    }

    setEditingAccess() {
        if (this.userData.menuAccessMap.RSKfrmRskType1124 && this.userData.menuAccessMap.RSKfrmRskType1124.accessType == 'E') {
            if (this.domain.currentSelectedRecord) {
                this.relationIsScreenReadOnly = this.domain.showHistory || (this.userData.businessUnit != this.domain.currentSelectedRecord.businessUnit && this.userData.businessUnit == this.userData.masterBusinessUnit);
            } else {
                this.relationIsScreenReadOnly = true;
            }
        } else {
            this.relationIsScreenReadOnly = true;
        }
    }

    loadGridData() {
        if (!this.gridConfig) {
            this.gridConfig = this.getGridConfig();
        } else {
            getGridInstance(this.gridContainer).option('columns', this.getGridColumns());
        }
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.type) {
            let params = {
                "type":         this.domain.currentSelectedRecord.type,
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit
            };
            this.rskTypeRelApprovalGroupService.getRskTypeApprGroupRelList(params).then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.rskTypeApprGroupRelList != null) {
                        this.gridData = data.rskTypeApprGroupRelList;
                    } else {
                        this.gridData = [];
                    }
                    this.createMapSource();
                }
            });
        }
    }

    createMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.gridData.slice(),
            "paginate": false
        });
    }

    getGridColumns () {
        let gridColumns = this.rskTypeRelApprovalGroupService.getGridColumns(this.vari[0]);
        if (!this.domain.currentSelectedRecord || !this.domain.currentSelectedRecord.enableApprovalRelationValue) {
            let locationCodeColumnIndex = gridColumns.findIndex(item => item.dataField == 'locateCode');
            if (locationCodeColumnIndex != -1) {
                gridColumns.splice(locationCodeColumnIndex, 1);
            }
        }
        return gridColumns;
    }

    getGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.getGridColumns();
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true
        };

        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            if (self.gridData.length > 0) {
                let filter = e.component.getCombinedFilter();
                let sortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;
                let keys = e.component.getSelectedRowKeys();
                let lastSelectedRow = self.selectedRelation;
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.selectedRelationIndex = 0;
                    self.selectedRelation = e.component.getSelectedRowsData()[0];
                } else if (lastSelectedRow) {
                    self.changeSelectedRow();
                }
                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);
                self.currentRelationGridResults = self.mapSource.store()._array.slice();
                if (filter || sortOptions || self.isFilteredOrSorted) {
                    self.isFilteredOrSorted = filter || sortOptions;
                    self.mapSource.load().done(function(items) {
                        self.currentRelationGridResults = items;
                        if (!self.firstLoad) {
                            let oldSelectedRelationIndex = self.selectedRelationIndex;
                            let oldSelectedRelation = self.selectedRelation;
                            self.selectedRelationIndex = self.currentRelationGridResults.indexOf(self.domain.currentSelectedRecord);
                            if (self.selectedRelationIndex < 0) {
                                self.selectedRelationIndex = 0;
                                self.selectedRelation = null;
                            } else {
                                self.selectedRelation = self.currentRelationGridResults[self.selectedRelationIndex];
                                if (oldSelectedRelationIndex != oldCurrentRecordIndex || self.domain.currentSelectedRecord != oldSelectedRelation) {
                                    self.changeSelectedRow();
                                }
                            }
                        } else {
                            self.firstLoad = false;
                        }
                    });
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            if (self.domain.relationDataEdited == false) {
                self.selectedRelationIndex = self.gridData.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.gridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes(self.selectedRelationIndex);
            }
            if (self.relationIsScreenReadOnly || ((e.selectedRowsData.length > 0) && (e.selectedRowsData[0].businessUnit != self.userData.businessUnit))) {
                self.disableDeleteButton = true;
            } else {
                self.disableDeleteButton = false;
            }
        };

        gridConfig.onCellClick = (e) => {
            if (self.relationIsScreenReadOnly || (e.data && e.data.businessUnit != self.userData.businessUnit)) {
                self.disableDeleteButton = true;
                e.component.columnOption("groupId", "allowEditing", false);
                e.component.columnOption("asmntOrder", "allowEditing", false);
                e.component.columnOption("asmntOrder", "cssClass", "readOnly");
                e.component.columnOption("locateCode", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("groupId", "allowEditing", true);
                e.component.columnOption("asmntOrder", "allowEditing", true);
                e.component.columnOption("asmntOrder", "cssClass", "");
                e.component.columnOption("locateCode", "allowEditing", true);
            }
            if (self.domain.relationDataEdited == false) {
                if (e.data) {
                    self.selectedRelationIndex = self.gridData.indexOf(e.data);
                    e.component.selectRowsByIndexes(self.selectedRelationIndex);
                }
                self.selectedRelationOriginalData = angular.copy(self.selectedRelation);
            } else {
                e.cancel = true;
            }
        };

        gridConfig.onEditingStart = (e) => {
            let index = self.gridData.indexOf(e.data);
            if (self.domain.relationDataEdited == true && index != self.selectedRelationIndex) {
                e.cancel = true;
            }
        };

        gridConfig.onEditorPreparing = (e) => {
            if (e.parentType == 'dataRow' && e.dataField == "asmntOrder") {
                e.editorOptions.onValueChanged = (args) => {
                    e.row.data[e.dataField] = args.value;
                    this.domain.relationDataEdited = true;
                };
            }
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'groupId') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.groupId) {
                            container.append(`${options.data.groupId} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (!self.relationIsScreenReadOnly && options.data.businessUnit == self.userData.businessUnit) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-click="vm.openGridApprovalGroupFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.groupId,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                    self.domain.relationDataEdited = true;
                                },
                                "maxLength": 8
                            });
                        if (!self.relationIsScreenReadOnly && options.data.businessUnit == self.userData.businessUnit) {
                            $(cellElement).css("position", "relative");
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openGridApprovalGroupFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                    col.validationRules = [
                        {
                            "type":    "required",
                            "message": self.vari[0].ENTER_VALID_LOGIN_ID
                        },
                    ];
                } else if (col.dataField === 'locateCode') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.locateCode) {
                            container.append(`${options.data.locateCode} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (!self.relationIsScreenReadOnly && options.data.businessUnit == self.userData.businessUnit) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-click="vm.openLocationCodeFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.locateCode,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value.toUpperCase());
                                    self.domain.relationDataEdited = true;
                                }
                            });
                        if (!self.relationIsScreenReadOnly && options.data.businessUnit == self.userData.businessUnit) {
                            $(cellElement).css("position", "relative");
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openLocationCodeFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                    col.validationRules = [
                        {
                            "type":    "required",
                            "message": self.vari[0].ENTER_VALID_LOCATION_CODE
                        },
                    ];
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            if (e.parentType == "dataRow") {
                if (e.dataField == 'asmntOrder') {
                    e.editorOptions.onValueChanged = function (args) {
                        e.row.data.asmntOrder = args.value >= 0 ? (args.value <= 9999999999 ? args.value : 9999999999) : 0;
                        self.domain.relationDataEdited = true;
                    };
                }
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.gridContainer, self.gridContainerGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridContainer, self.gridContainerGenericName, self.gridConfigList, self.vari[0]);
        };

        return gridConfig;
    }

    isDeleteDisabled () {
        return this.disableDeleteButton || !this.selectedRelation || Object.keys(this.selectedRelation).length == 0;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.gridContainer);
        dataGrid.selectRows(this.selectedRelation, false);
        this.scrollToSelectedListRow(dataGrid, this.selectedRelationIndex);
    }

    scrollToSelectedListRow ( dataGrid, rowIndex ) {
        if ( rowIndex >= 0 ) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor( rowIndex / pgSize );
            if ( pageIndex !== dataGrid.pageIndex() ) {
                dataGrid.pageIndex( pageIndex );
            }
        }
    }

    openLocationCodeFindForm(index) {
        if (!this.domain.relationDataEdited || this.gridData[index] == this.selectedRelation) {
            this.findFormLoaded.locationFindForm = true;
            this.timeout(() => {
                angular.element('#locationQuery').modal('show');
                openLocationFindForm(this);
            }, 0);
        }
    }

    locationFindFormGridClickOK(selectedRows) {
        if (selectedRows && selectedRows[0] && selectedRows[0].locateCode) {
            angular.element('#locationQuery').modal('hide');
            this.selectedRelation.locateCode = selectedRows[0].locateCode;
            this.domain.relationDataEdited = true;
        }
    }

    openGridApprovalGroupFindForm(index) {
        this.selectMultipleRelation = false;
        this.isAddingApprovalGroupRelation = true;
        if (!this.domain.relationDataEdited || this.gridData[index] == this.selectedRelation) {
            this.findFormLoaded.reassigneeFindForm = true;
            this.timeout(() => {
                openPersonApprovalGroupModal(this, "RSK_APPROVALS_NO_DEFAULT", true, this.selectMultipleRelation);
            }, 0);
        }
    }

    insertMultipleRelation() {
        this.selectMultipleRelation = true;
        this.isAddingApprovalGroupRelation = true;
        this.findFormLoaded.reassigneeFindForm = true;
        this.timeout(() => {
            openPersonApprovalGroupModal(this, "RSK_APPROVALS_NO_DEFAULT", true, this.selectMultipleRelation);
        }, 0);
    }

    approvalGroupFindFormGridClickOK(selectedRows) {
        if (this.selectMultipleRelation) {
            if (selectedRows && selectedRows.length > 0) {
                let exist = selectedRows.some(item => this.gridData.some(item2 => item2.groupId == item.apprGrp));
                if (exist) {
                    this.messageDialogBoxService.show(this.getVariMessage("DUPLICATE"), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let self = this;
                    selectedRows.forEach(function(element) {
                        if (element.apprGrp) {
                            let params = {
                                "rskTypeApprGroupRelRecord": {
                                    "rskType":          self.domain.currentSelectedRecord.type,
                                    "groupId":          element.apprGrp,
                                    "origBusinessUnit": element.businessUnit,
                                    "businessUnit":     self.userData.businessUnit
                                }
                            };
                            self.rskTypeRelApprovalGroupService.updateSaveRskApprGroupRelRecord(params).then(data => {
                                if (data.message) {
                                    let warningMessage = self.vari[0][data.message] ? self.vari[0][data.message] : data.message;
                                    self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
                                } else {
                                    self.gridData.push(data.rskTypeApprGroupRelRecord);
                                }
                            });
                        }
                    });
                }
            }
        } else {
            if (selectedRows && selectedRows[0] && selectedRows[0].apprGrp) {
                this.selectedRelation.groupId = selectedRows[0].apprGrp;
                this.selectedRelation.origBusinessUnit = selectedRows[0].businessUnit;
                this.selectedRelation.groupDesc = selectedRows[0].description;
                this.domain.relationDataEdited = true;
            }
        }
    }

    addRelation() {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation = {
            "rskType":          this.domain.currentSelectedRecord.type,
            "groupId":          null,
            "asmntOrder":       null,
            "groupDesc":        null,
            "locateCode":       null,
            "dateModifiedText": null,
            "whoModified":      null,
            "origBusinessUnit": this.userData.businessUnit,
            "businessUnit":     this.userData.businessUnit
        };
        this.gridData.push(newRelation);
        this.createMapSource();
        this.selectedRelation = newRelation;
        this.selectedRelationIndex = this.gridData.length - 1;
        let dataGrid = getGridInstance(this.gridContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
        this.openGridApprovalGroupFindForm(this.selectedRelationIndex);
    }

    cancelRelationChanges() {
        if (this.isCreatingNewRelation) {
            this.gridData.splice(this.gridData.length - 1, 1);
            if (this.gridData.length > 0) {
                this.selectedRelationIndex = 0;
                this.selectedRelation = this.gridData[this.selectedRelationIndex];
                let dataGrid = getGridInstance(this.gridContainer);
                dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
            }
        } else {
            this.selectedRelation = this.selectedRelationOriginalData;
            this.gridData[this.selectedRelationIndex] = this.selectedRelationOriginalData;
        }
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.createMapSource();
    }

    saveRelationChanges() {
        let params = {
            "rskTypeApprGroupRelRecord": this.selectedRelation
        };
        if (params.rskTypeApprGroupRelRecord.groupId) {
            if (this.gridData.map(item => {
                return item.groupId;
            }).indexOf(this.selectedRelation.groupId) != this.gridData.map(item => {
                return item.groupId;
            }).lastIndexOf(this.selectedRelation.groupId)) {
                let warningMessage = this.vari[0].DUPLICATE_RSK_TYPE_TO_APPR_GROUP_REL;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                return;
            }
            this.rskTypeRelApprovalGroupService.updateSaveRskApprGroupRelRecord(params).then(data => {
                if (data.message) {
                    if (data.message != 'DUPLICATE') {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.timeout(() => {
                                let dataGrid = getGridInstance(this.gridContainer);
                                dataGrid.focus(dataGrid.getCellElement(this.selectedRelationIndex, "groupId"));
                                dataGrid.editCell(this.selectedRelationIndex, 'groupId');
                            }, 100);
                        });
                    }
                } else {
                    let index = this.gridData.indexOf(this.selectedRelation);
                    if (index != -1) {
                        this.gridData[index] = data.rskTypeApprGroupRelRecord;
                    }
                    this.isCreatingNewRelation = false;
                    this.domain.relationDataEdited = false;
                    this.createMapSource();
                }
            });
        } else {
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_ENTER_A_VALUE_BEFORE_CONTINUING"), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.timeout(() => {
                    let dataGrid = getGridInstance(this.gridContainer);
                    dataGrid.focus(dataGrid.getCellElement(this.selectedRelationIndex, "groupId"));
                    dataGrid.editCell(this.selectedRelationIndex, 'groupId');
                }, 0);
            });
        }
    }

    openDeleteRelationConfirmation() {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation() {
        let params = {
            "rskTypeApprGroupRelRecord": this.selectedRelation,
            "businessUnit":              this.selectedRelation.businessUnit
        };
        this.rskTypeRelApprovalGroupService.deleteRskTypeApprGroupRelRecord(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromRelationGrid();
            }
        });
    }

    removeFromRelationGrid() {
        if (this.gridData && this.gridData.length > 0) {
            let index = this.gridData.indexOf(this.selectedRelation);
            if (index != -1) {
                this.gridData.splice(index, 1);
                if (this.gridData.length > 0) {
                    if (this.gridData.length == index) {
                        this.selectedRelationIndex--;
                    }
                    let dataGrid = getGridInstance(this.gridContainer);
                    dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
                    this.selectedRelation = this.gridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex = 0;
                    this.selectedRelation = {};
                }
            }
        }
        this.createMapSource();
    }
}

export default RskTypeRelApprovalGroupController;
