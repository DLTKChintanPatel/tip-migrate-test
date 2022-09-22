// LINT_TAG 9D7A77313313D46C98DDB198D931F28721E1668CA0C8D3F41905DF641FFBBE7A
'use strict';
import $log from 'hlog';
import acSecurityGroupController from '../acSecurityGroup.controller';
import GridController from '../../../../../grid/grid.controller';
import { getGridInstance } from '../../../../../grid/grid.controller';
import { openDispositionCodeFindForm } from '../../../../../common/dispositionCodeFindForm/dispositionCodeFindForm.controller';

class acSecurityGroupDispCdRelController extends acSecurityGroupController {
    constructor(acSecurityGroupDispCdRelService, dataService, $state, acsecuritygroupdomain, $stateParams, $q, $scope, $timeout, $compile, messageDialogBoxService) {
        super('acSecurityGroupDispCdRel', dataService, acsecuritygroupdomain, acSecurityGroupDispCdRelService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.scope = $scope;
        this.$compile = $compile;
        this.domain = acsecuritygroupdomain;
        this.acSecurityGroupDispCdRelService = acSecurityGroupDispCdRelService;
        this.userData = this.dataService.getUser().getUserData();

        this.secGrpToDispCdRelationGridData = [];
        this.gridDataCopyBeforeInserting = [];
        this.oldRecord = {};
        // this.gridSecurityGroupDispCdRelContainer = 'gridContainer';
        // this.gridSecurityGroupDispCdRelConfig = this.getGridConfigs(this);
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs();

        // if (this.domain.secGrpToDispCdRelationGridData && this.domain.secGrpToDispCdRelationGridData.length > 0) {
        //     this.secGrpToDispCdRelationGridData = this.domain.secGrpToDispCdRelationGridData;
        // } else
        if (this.domain.currentSelectedRecord) {
            this.loadSecGrpToDispCdRelationGridData();
        }

        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.disableDeleteButton = false;
        this.multiSelectFindForm = false;
        this.newRec = 0;
        this.continueModel = [];

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        super.activate();

        var self = this;
        $scope.$on('RECORD_CHANGED', function (event, arg) {
            if (self.domain.currentSelectedRecord) {
                self.loadSecGrpToDispCdRelationGridData();
            }
            self.relationDataEdited = false;
        });

        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            if (self.domain.currentSelectedRecord.securityGroup) {
                self.saveSecurityGroup(self.domain.currentSelectedRecord);
            } else {
                let warningMessage = self.vari[0].ENTER_SECURITY_GROUP;
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            }
        } );

        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            if (self.relationDataEdited) {
                event.preventDefault();
                let warningMessage = self.vari[0].SAVE_DATA_WARNING;
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    loadSecGrpToDispCdRelationGridData() {
        let params = {
            "businessUnit":  this.userData.businessUnit,
            "securityGroup": this.domain.currentSelectedRecord.securityGroup,
        };
        this.dataService.getSecGrpToDispCdRelList(params)
            .then(data => {
                $log.info('secGrpToDispCdRelationGridData: ', data);
                if (data.data.message) {
                    let warningMessage = data.data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.data.securityGrpToDispCdRelList) {
                        this.secGrpToDispCdRelationGridData = data.data.securityGrpToDispCdRelList;
                    } else {
                        this.secGrpToDispCdRelationGridData = [];
                    }
                    this.disableDeleteButton = !(this.secGrpToDispCdRelationGridData.length > 0) ;
                    getGridInstance(this.gridListContainer).refresh();
                }
            });
    }

    addSecurityGroupRelation() {
        var self = this;
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        let params = {
            "securityGroup":    this.domain.currentSelectedRecord.securityGroup,
            "businessUnit":     this.userData.businessUnit,
            "gsecToDisCdRelPk": 0
        };
        this.secGrpToDispCdRelationGridData.push(params);
        this.selectedRelationIndex = this.secGrpToDispCdRelationGridData.length - 1;
        this.selectedRelation = this.secGrpToDispCdRelationGridData[this.selectedRelationIndex];
        this.newRec = this.selectedRelationIndex;
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
    }

    deleteSecurityGroupRelation() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.modelClickYes();
                }
            });
    }

    modelClickYes() {
        this.deleteRelation();
    }

    deleteRelation() {
        let params = {
            "secGrpToDispCdRelList": [],
            "securityGroup":         this.domain.currentSelectedRecord.securityGroup,
            "businessUnit":          this.userData.businessUnit,
            "isDeleting":            true
        };
        params.secGrpToDispCdRelList.push(this.selectedRelation);
        this.dataService.updateSecGrpToDispCdRel(params).then(data => {
            if (data.data.message) {
                let warningMessage = data.data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.secGrpToDispCdRelationGridData.splice(this.selectedRelationIndex, 1);
                if (this.secGrpToDispCdRelationGridData.length > 0) {
                    if (this.selectedRelationIndex == 0) {
                        this.selectedRelation = this.secGrpToDispCdRelationGridData[this.selectedRelationIndex];
                    } else {
                        this.selectedRelationIndex--;
                        this.newRec = this.selectedRelationIndex;
                        this.selectedRelation = this.secGrpToDispCdRelationGridData[this.selectedRelationIndex];
                    }
                    let dataGrid = getGridInstance(this.gridListContainer);
                    dataGrid.selectRows(this.selectedRelation, false);
                } else {
                    this.disableDeleteButton = true;
                }
                this.secGrpToDispCdRelationGridData = data.data.securityGrpToDispCdRelList;
                getGridInstance(this.gridListContainer).refresh();
            }
        });
    }

    saveSecurityGroupRelation() {
        let data = [];
        let param = {
            "gsecToDisCdRelPk": 0,
            "disCode":          this.selectedRelation.disCode ? this.selectedRelation.disCode.toUpperCase() : null,
            "businessUnit":     this.selectedRelation.businessUnit
        };
        data.push(param);
        if (!this.multiSelectFindForm) {
            this.saveSecGrpToDispCdRel(data);
        }
    }

    rowCancelChanges() {
        if (this.relationNewRecord == true) {
            this.secGrpToDispCdRelationGridData.splice(this.selectedRelationIndex, 1);
            if (this.secGrpToDispCdRelationGridData.length > 0) {
                if (this.selectedRelationIndex == 0) {
                    this.selectedRelation = this.secGrpToDispCdRelationGridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex--;
                    this.newRec = this.selectedRelationIndex;
                    this.selectedRelation = this.secGrpToDispCdRelationGridData[this.selectedRelationIndex];
                }
                let dataGrid = getGridInstance(this.gridListContainer);
                dataGrid.selectRows(this.selectedRelation, false);
            }
        } else {
            this.selectedRelation = this.selectedRelationCopy;
            this.secGrpToDispCdRelationGridData[this.selectedRelationIndex] = this.selectedRelationCopy;
        }

        this.relationDataEdited = false;
        this.relationNewRecord = false;
    }

    getListGridConfigs() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.acSecurityGroupDispCdRelService.getListGridColumns(this.vari[0], this.userData);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !self.domain.viewOnly,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            e.component.beginUpdate();
            superOnContentReady( e, true );
            $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && !self.newRec) {
                e.component.selectRowsByIndexes(0);
                self.selectedRelationIndex = 0;
                self.selectedRelation = self.secGrpToDispCdRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes(self.newRec);
            }
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (self.relationDataEdited == false) {
                self.selectedRelationIndex = self.secGrpToDispCdRelationGridData.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.secGrpToDispCdRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes(self.selectedRelationIndex);
            }
            if (!e.selectedRowsData || e.selectedRowsData.length == 0 ||  ((e.selectedRowsData.length > 0) && (e.selectedRowsData[0].businessUnit != self.userData.businessUnit))) {
                self.disableDeleteButton = true;
            } else {
                self.disableDeleteButton = false;
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
        };

        gridConfig.onCellClick = (e) => {
            if ((e.data && e.data.businessUnit != self.userData.businessUnit) || self.domain.viewOnly) {
                self.disableDeleteButton = true;
                e.component.columnOption("disCode", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("disCode", "allowEditing", true);
            }
            if (self.relationDataEdited == false) {
                self.newRec = self.secGrpToDispCdRelationGridData.indexOf(e.data);
                e.component.selectRowsByIndexes(self.newRec);
            } else {
                e.cancel = true;
            }
            self.selectedRelationCopy = angular.copy(self.selectedRelation);
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = self.secGrpToDispCdRelationGridData.indexOf(e.data);
            if (self.relationDataEdited == true && index != self.selectedRelationIndex) {
                e.cancel = true;
            }
            self.oldRecord.gsecToDisCdRelPk = e.data.gsecToDisCdRelPk;
            self.gridDataCopyBeforeInserting = angular.copy(self.secGrpToDispCdRelationGridData);
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'disCode') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.disCode) {
                            container.append(`${options.data.disCode} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit && !self.domain.viewOnly) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openDisCodeFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.disCode,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value);
                                    self.relationDataEdited = true;
                                }
                            });
                        if (options.data.businessUnit == self.userData.businessUnit && !self.domain.viewOnly) {
                            $(cellElement).css("position", "relative");
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openDisCodeFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                    col.validationRules = [
                        {
                            "type":    "required",
                            "message": self.vari[0].ENTER_VALID_DISP_CD
                        },
                    ];
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            // if (e.dataField == "disCode") {
            //     e.editorOptions.onValueChanged = function (args) {
            //         $log.info('onValueChanged', args);
            //         e.row.data.disCode = args.value;
            //         self.relationDataEdited = true;
            //     };
            // }
        };

        return gridConfig;
    }

    //Find Form Start
    openDisCodeFindForm(index) {
        let datagrid = getGridInstance(this.gridListContainer);
        this.gridKey = datagrid.getKeyByRowIndex(index);
        this.gridDataCopyBeforeInserting = angular.copy(this.secGrpToDispCdRelationGridData);
        this.oldRecord = this.gridKey;
        this.multiSelectFindForm = false;
        angular.element("#dispositionCodeQuery").modal("show");
        openDispositionCodeFindForm(this, false);
    }

    openDisCodeFindFormToInsertMultiple() {
        // angular.element('#locationQuery').modal('show');
        this.multiSelectFindForm = true;
        angular.element("#dispositionCodeQuery").modal("show");
        openDispositionCodeFindForm(this, true);
    }

    //For Multiple
    dispositionCodeFindFormGridClickOK(data) {
        this.gridKey.disCode = data.disCode;
        this.gridKey.dispCdDesc = data.disLongDesc;
        this.gridKey.businessUnit = this.userData.businessUnit;
        this.gridKey.origBusinessUnit = data.businessUnit;
        this.gridKey.whoModified = this.userData.loginId;
        this.gridKey.dateRevised = this.getCurrentDate();
        this.relationDataEdited = true;
        this.relationNewRecord = true;
    }

    //For single
    dispositionCodeFindFormMultipleGridClickOK(data) {
        this.saveSecGrpToDispCdRel(data);
    }
    //Find Form End

    saveSecGrpToDispCdRel(data) {
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.newRec = this.selectedRelationIndex;

        let exists = false;

        let params = {
            "secGrpToDispCdRelList": [],
            "securityGroup":         null,
            "businessUnit":          this.userData.businessUnit
        };
        for (var i = 0; i < data.length; i++) {
            if (data[i].disCode) {
                exists = false;
                for (var j = 0; j < this.secGrpToDispCdRelationGridData.length; j++) {
                    exists = false;

                    if (!this.multiSelectFindForm && this.gridDataCopyBeforeInserting[j].disCode && (this.gridDataCopyBeforeInserting[j].disCode == data[i].disCode)) {
                        exists = true;
                        break;
                    } else if (this.multiSelectFindForm && this.secGrpToDispCdRelationGridData[j].disCode == data[i].disCode) {
                        exists = true;
                        break;
                    }
                }
                if (!exists) {
                    var secGrpToDispCdRel = {
                        "gsecToDisCdRelPk": this.oldRecord.gsecToDisCdRelPk ? this.oldRecord.gsecToDisCdRelPk : 0,
                        "securityGroup":    this.domain.currentSelectedRecord.securityGroup,
                        "disCode":          data[i].disCode,
                        "businessUnit":     this.userData.businessUnit,
                        "origBusinessUnit": data[i].businessUnit,
                        "whoModified":      this.userData.loginId,
                        "dateModified":     this.getCurrentDate()
                    };
                    params.secGrpToDispCdRelList.push(secGrpToDispCdRel);
                    params.isDeleting = false;
                } else {
                    let warningMessage = this.vari[0].DUPLICATE_NC_DISP_REL_EXIST;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    if (data[i].gsecToDisCdRelPk == 0) {
                        this.setParamOnError();
                    } else {
                        this.multiSelectFindForm = false;
                    }
                }
                params.securityGroup = this.domain.currentSelectedRecord.securityGroup;
            } else {
                let warningMessage = this.vari[0].ENTER_VALID_DISP_CD;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                exists = true;
                this.setParamOnError();
            }
        }
        if (!exists) {
            this.dataService.updateSecGrpToDispCdRel(params).then(result => {
                if (result.data.message) {
                    if (result.data.message == "ENTER_VALID_DISP_CD") {
                        let warningMessage = this.vari[0].ENTER_VALID_DISP_CD;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        if (this.oldRecord.gsecToDisCdRelPk != 0) {
                            this.loadSecGrpToDispCdRelationGridData();
                        }
                    } else {
                        let warningMessage = result.data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    if (this.multiSelectFindForm) {
                        this.relationDataEdited = false;
                        this.relationNewRecord = false;
                        this.multiSelectFindForm = false;
                    }
                    this.disableDeleteButton = false;
                    this.secGrpToDispCdRelationGridData = result.data.securityGrpToDispCdRelList;
                    getGridInstance(this.gridListContainer).refresh();
                }
            });
        }
    }

    setParamOnError() {
        this.relationDataEdited = true;
        this.relationNewRecord = true;
    }

    getCurrentDate() {
        let currentDate = new Date();
        currentDate = this.dateToFrmtDate(currentDate);
        return currentDate;
    }
}

export default acSecurityGroupDispCdRelController;
