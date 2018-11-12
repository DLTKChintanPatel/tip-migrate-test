// LINT_TAG 92FE3FC087B666B76AFBC833E8C524E9E1E7132688A46E5BCF55280140269E48
'use strict';
import $log from 'hlog';
import CaTypeController from '../../caType.controller';
import GridController from './../../../../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from './../../../../../../grid/grid.controller';

import {openLocationFindForm} from '../../../../../../common/locationFindForm/locationFindForm.controller';

class CaTypeRelApprovalGroupController extends CaTypeController {
    constructor(caTypeRelApprovalGroupService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $location, $timeout, $compile, caTypeService, messageDialogBoxService) {
        super("caTypeRelApprovalGroup", caTypeService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.$compile = $compile;
        this.caTypeRelApprovalGroupService = caTypeRelApprovalGroupService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
        this.gridData = [];
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.selectedRelationIndex = 0;
        this.selectedRelation = {};
        this.gridContainer = "caTypeRelApprovalGroup";
        this.scope.$on('CA_TYPE_RECORD_CHANGED',function(event,arg){
            self.loadGridData.call(self);
        });
        this.loadGridData();
    }

    loadGridData() {
        this.gridConfig = this.getGridConfig();
        if(this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.type) {
            let params = {
                type: this.domain.currentSelectedRecord.type,
                businessUnit: this.domain.currentSelectedRecord.businessUnit
            }

            this.caTypeRelApprovalGroupService.getCaTypeApprGroupRelList(params).then(data => {
                if(data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if(data.caTypeApprGroupRelList != null && data.caTypeApprGroupRelList.length > 0) {
                        this.gridData = data.caTypeApprGroupRelList;
                    } else {
                        this.gridData = [
                            {
                                groupId: 'Shawon', 
                                asmntOrder: 12,
                                groupDesc: 'Description',
                                locateCode: 'locateCode',
                                dateModifiedText: 'dateModifiedText',
                                whoModified: 'Shawon',
                                origBusinessUnit: 'ORA',
                                businessUnit: 'ORA'
                            },
                            {
                                groupId: 'Shakil', 
                                asmntOrder: 13,
                                groupDesc: 'Description',
                                locateCode: 'locateCode',
                                dateModifiedText: 'dateModifiedText',
                                whoModified: 'Shawon',
                                origBusinessUnit: 'PRD',
                                businessUnit: 'PRD'
                            }
                        ];
                    }
                }
            })
        }
    }

    getGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.caTypeRelApprovalGroupService.getGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": true,
        };

        gridConfig.bindingOptions = {
            dataSource: 'vm.results'
        };

        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            if(self.gridData.length > 0) {
                var keys = e.component.getSelectedRowKeys();
                if (keys.length == 0 && !self.selectedRelationIndex) {
                    $log.info("Selecting First Row");
                    e.component.selectRowsByIndexes(0);
                    self.selectedRelationIndex = 0;
                    self.selectedRelation = self.gridData[self.selectedRelationIndex];
                } else {
                    e.component.selectRowsByIndexes(self.selectedRelationIndex);
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (self.domain.relationDataEdited == false) {
                self.selectedRelationIndex = self.gridData.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.gridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes(self.selectedRelationIndex);
            }
            if ((e.selectedRowsData.length > 0) && (e.selectedRowsData[0].businessUnit != self.userData.businessUnit)) {
                self.disableDeleteButton = true;
            } else {
                self.disableDeleteButton = false;
            }
        };

        gridConfig.onCellClick = (e) => {
            if (e.data && e.data.businessUnit != self.userData.businessUnit) {
                self.disableDeleteButton = true;
                e.component.columnOption("groupId", "allowEditing", false);
                e.component.columnOption("asmntOrder", "allowEditing", false);
                e.component.columnOption("locateCode", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("groupId", "allowEditing", true);
                e.component.columnOption("asmntOrder", "allowEditing", true);
                e.component.columnOption("locateCode", "allowEditing", true);
            }
            if (self.domain.relationDataEdited == false) {
                if(e.data) {
                    self.selectedRecordIndex = self.gridData.indexOf(e.data);
                    e.component.selectRowsByIndexes(self.selectedRecordIndex);
                }
            } else {
                self.selectedRelationOriginalData = angular.copy(self.selectedRelation);
                e.cancel = true;
            }
        }

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = self.gridData.indexOf(e.data);
            if (self.domain.relationDataEdited == true && index != self.selectedRelationIndex) {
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
                if (col.dataField === 'groupId') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.groupId) {
                            container.append(`${options.data.groupId} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-click="vm.openGridApprovalGroupFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.validationRules = [
                        {
                            type: "required",
                            message: self.vari[0].ENTER_VALID_LOGIN_ID
                        },
                    ];
                } else if (col.dataField === 'locateCode') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.locateCode) {
                            container.append(`${options.data.locateCode} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-click="vm.openLocationCodeFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.validationRules = [
                        {
                            type: "required",
                            message: self.vari[0].ENTER_VALID_LOCATION_CODE
                        },
                    ];
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            if (e.dataField == "groupId") {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.groupId = args.value;
                    self.domain.relationDataEdited = true;
                };
            } else if(e.dataField == 'asmntOrder') {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.asmntOrder = args.value;
                    self.domain.relationDataEdited = true;
                };
            } else if(e.dataField == 'locateCode') {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.locateCode = args.value;
                    self.domain.relationDataEdited = true;
                };
            }
        };

        return gridConfig;
    }

    openLocationCodeFindForm(index) {
        if(!this.domain.relationDataEdited || this.gridData[index] == this.selectedRelation) {
            angular.element('#locationQuery').modal('show');
            openLocationFindForm(this);
        }
    }

    locationFindFormGridClickOK (selectedRows) {
        if(selectedRows && selectedRows[0] && selectedRows[0].locateCode) {
            angular.element('#locationQuery').modal('hide');
            this.selectedRelation.locateCode = selectedRows[0].locateCode;
            this.domain.relationDataEdited = true;
        }
    }

    openGridApprovalGroupFindForm(index) {

    }

    insertMultipleRelation() {

    }

    addRelation() {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation = {
            caType: this.domain.currentSelectedRecord.type,
            groupId: null, 
            asmntOrder: null,
            groupDesc: null,
            locateCode: null,
            dateModifiedText: null,
            whoModified: null,
            origBusinessUnit: this.userData.businessUnit,
            businessUnit: this.userData.businessUnit
        }
        this.gridData.push(newRelation);
        this.selectedRelation = newRelation;
        this.selectedRelationIndex = this.gridData.length - 1;
        let dataGrid = getGridInstance(this.gridContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
    }

    cancelRelationChanges() {
        if(this.isCreatingNewRelation) {
            this.gridData.splice(this.gridData.length - 1, 1);
            if(this.gridData.length > 0) {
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
    }

    saveRelationChanges() {
        let params = {
            caTypeApprGroupRelRecord: this.selectedRelation,
            isNew: this.isCreatingNewRelation
        };

        if(params.caTypeApprGroupRelRecord.groupId) {
            this.caTypeRelApprovalGroupService.updateSaveCaApprGroupRelRecord(params).then(data => {
                if(data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let index = this.gridData.indexOf(this.selectedRelation);
                    if(index != -1) {
                        this.gridData[index] = data.caTypeApprGroupRelRecord;
                    }
                    this.isCreatingNewRelation = false;
                    this.domain.relationDataEdited = false;
                }
            })
        } else {
            let warningMessage = "Enter a valid Group Id";
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    openDeleteRelationConfirmation() {
        this.messageDialogBoxService.show(this.vari[0].DELETE_REC_YES_NO, this.enums.MESSAGE_DIALOG_BOX.YESNO)
        .then(response => {
            if(response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation() {
        let params = {
            caType: this.selectedRelation.caType,
            groupId: this.selectedRelation.groupId,
            businessUnit: this.selectedRelation.businessUnit
        }

        this.caTypeRelApprovalGroupService.deleteCaTypeApprGroupRelRecord(params).then(data => {
            if(data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromRelationGrid();
            }
        })

    }

    removeFromRelationGrid() {
        if(this.gridData && this.gridData.length > 0) {
            let index = this.gridData.indexOf(this.selectedRelation);
            if(index != -1) {
                this.gridData.splice(index, 1);
                if(this.gridData.length > 0) {
                    if(this.gridData.length == index) {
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
    }
}

export default CaTypeRelApprovalGroupController;