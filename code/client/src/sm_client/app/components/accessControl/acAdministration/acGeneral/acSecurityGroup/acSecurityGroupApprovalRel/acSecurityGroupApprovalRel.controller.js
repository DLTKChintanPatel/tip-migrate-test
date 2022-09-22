// LINT_TAG EA1C62FB8714FDCFEF5C0706D9B7D48EF20791C6B9D80479C11E32FC4F3BBB8B
'use strict';
import $log from 'hlog';
import acSecurityGroupController from '../acSecurityGroup.controller';
import GridController from '../../../../../grid/grid.controller';
import { getGridInstance } from '../../../../../grid/grid.controller';
import { openPersonApprovalGroupModal } from '../../../../../common/reassigneeFindForm/reassigneeFindForm.controller';

class acSecurityGroupApprovalRelController extends acSecurityGroupController {
    constructor(acSecurityGroupApprovalRelService, dataService, $state, acsecuritygroupdomain, $stateParams, $q, $scope, $timeout, $compile, messageDialogBoxService) {
        super('acSecurityGroupApprovalRel', dataService, acsecuritygroupdomain, acSecurityGroupApprovalRelService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.scope = $scope;
        this.$compile = $compile;
        this.domain = acsecuritygroupdomain;
        this.acSecurityGroupApprovalRelService = acSecurityGroupApprovalRelService;
        this.userData = this.dataService.getUser().getUserData();

        this.secGrpToApprRelationGridData = [];
        this.gridDataCopyBeforeInserting = [];
        this.oldRecord = {};
        // this.gridSecurityGroupApprovalRelContainer = 'gridContainer';
        // this.gridSecurityGroupApprovalRelConfig = this.getGridConfigs(this);
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs();

        // if (this.domain.secGrpToApprRelationGridData && this.domain.secGrpToApprRelationGridData.length > 0) {
        //     this.secGrpToApprRelationGridData = this.domain.secGrpToApprRelationGridData;
        // } else
        if (this.domain.currentSelectedRecord) {
            this.loadSecGrpToApprRelationGridData();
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
                self.loadSecGrpToApprRelationGridData();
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

    loadSecGrpToApprRelationGridData() {
        let params = {
            "businessUnit":  this.userData.businessUnit,
            "securityGroup": this.domain.currentSelectedRecord.securityGroup,
        };
        this.dataService.getSecGrpToApprRelList(params)
            .then(data => {
                $log.info('secGrpToApprRelationGridData: ', data);
                if (data.data.message) {
                    let warningMessage = data.data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.data.securityGrpToApprRelList) {
                        this.secGrpToApprRelationGridData = data.data.securityGrpToApprRelList;
                    } else {
                        this.secGrpToApprRelationGridData = [];
                    }
                    this.disableDeleteButton = !(this.secGrpToApprRelationGridData.length > 0) ;
                    getGridInstance(this.gridListContainer).refresh();
                }
            });
    }

    addSecurityGroupRelation() {
        var self = this;
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        let params = {
            "securityGroup":   this.domain.currentSelectedRecord.securityGroup,
            "businessUnit":    this.userData.businessUnit,
            "gsecToApprGrpPk": 0
        };
        this.secGrpToApprRelationGridData.push(params);
        this.selectedRelationIndex = this.secGrpToApprRelationGridData.length - 1;
        this.selectedRelation = this.secGrpToApprRelationGridData[this.selectedRelationIndex];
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
            "secGrpToApprRelList": [],
            "securityGroup":       this.domain.currentSelectedRecord.securityGroup,
            "businessUnit":        this.userData.businessUnit,
            "isDeleting":          true
        };
        params.secGrpToApprRelList.push(this.selectedRelation);
        this.dataService.updateSecGrpToApprRel(params).then(data => {
            if (data.data.message) {
                let warningMessage = data.data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.secGrpToApprRelationGridData.splice(this.selectedRelationIndex, 1);
                if (this.secGrpToApprRelationGridData.length > 0) {
                    if (this.selectedRelationIndex == 0) {
                        this.selectedRelation = this.secGrpToApprRelationGridData[this.selectedRelationIndex];
                    } else {
                        this.selectedRelationIndex--;
                        this.newRec = this.selectedRelationIndex;
                        this.selectedRelation = this.secGrpToApprRelationGridData[this.selectedRelationIndex];
                    }
                    let dataGrid = getGridInstance(this.gridListContainer);
                    dataGrid.selectRows(this.selectedRelation, false);
                } else {
                    this.disableDeleteButton = true;
                }
                this.secGrpToApprRelationGridData = data.data.securityGrpToApprRelList;
                getGridInstance(this.gridListContainer).refresh();
            }
        });
    }

    saveSecurityGroupRelation() {
        let data = [];
        let param = {
            "gsecToApprGrpPk": 0,
            "approvalGroup":   this.selectedRelation.approvalGroup ? this.selectedRelation.approvalGroup.toUpperCase() : null,
            "businessUnit":    this.selectedRelation.businessUnit
        };
        data.push(param);
        if (!this.multiSelectFindForm) {
            this.saveSecGrpToApprRel(data);
        }
    }

    rowCancelChanges() {
        if (this.relationNewRecord == true) {
            this.secGrpToApprRelationGridData.splice(this.selectedRelationIndex, 1);
            if (this.secGrpToApprRelationGridData.length > 0) {
                if (this.selectedRelationIndex == 0) {
                    this.selectedRelation = this.secGrpToApprRelationGridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex--;
                    this.newRec = this.selectedRelationIndex;
                    this.selectedRelation = this.secGrpToApprRelationGridData[this.selectedRelationIndex];
                }
                let dataGrid = getGridInstance(this.gridListContainer);
                dataGrid.selectRows(this.selectedRelation, false);
            }
        } else {
            this.selectedRelation = this.selectedRelationCopy;
            this.secGrpToApprRelationGridData[this.selectedRelationIndex] = this.selectedRelationCopy;
        }

        this.relationDataEdited = false;
        this.relationNewRecord = false;
    }

    getListGridConfigs() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.acSecurityGroupApprovalRelService.getListGridColumns(this.vari[0], this.userData);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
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
                self.selectedRelation = self.secGrpToApprRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes(self.newRec);
            }
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (self.relationDataEdited == false) {
                self.selectedRelationIndex = self.secGrpToApprRelationGridData.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.secGrpToApprRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes(self.selectedRelationIndex);
            }
            if (!e.selectedRowsData || e.selectedRowsData.length == 0 || ((e.selectedRowsData.length > 0) && (e.selectedRowsData[0].businessUnit != self.userData.businessUnit))) {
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
                e.component.columnOption("approvalGroup", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("approvalGroup", "allowEditing", true);
            }
            if (self.relationDataEdited == false) {
                self.newRec = self.secGrpToApprRelationGridData.indexOf(e.data);
                e.component.selectRowsByIndexes(self.newRec);
            } else {
                e.cancel = true;
            }
            self.selectedRelationCopy = angular.copy(self.selectedRelation);
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = self.secGrpToApprRelationGridData.indexOf(e.data);
            if (self.relationDataEdited == true && index != self.selectedRelationIndex) {
                e.cancel = true;
            }
            self.oldRecord.gsecToApprGrpPk = e.data.gsecToApprGrpPk;
            self.gridDataCopyBeforeInserting = angular.copy(self.secGrpToApprRelationGridData);
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'approvalGroup') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.approvalGroup) {
                            container.append(`${options.data.approvalGroup} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit && !self.domain.viewOnly) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openApprovalGroupFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.approvalGroup,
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
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openApprovalGroupFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                    col.validationRules = [
                        {
                            "type":    "required",
                            "message": self.vari[0].PLEASE_ENTER_VALID_APPROVAL_GROUP
                        },
                    ];
                }
            });
        };

        gridConfig.onRowUpdating = ( e ) =>{
            $log.info( 'onRowUpdating', e );
            let d = $.Deferred();
            e.cancel = d.promise();

            if ( ( e.oldData.approvalGroup != e.newData.approvalGroup ) && e.newData.approvalGroup ) {
                let params = {
                    "isSearchByPerson":                false,
                    "isSearchByApprGrp":               true,
                    "isSearchByCommCode":              false,
                    "isSearchByEndUsePartModelNumber": false,
                    "apprGrp":                         e.newData.approvalGroup,
                    "businessUnit":                    this.userData.businessUnit
                };

                this.dataService.findAssigneeList( params ).then( data =>{
                    if (data.data.message) {
                        this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (data.data.assigneeRecordList.length > 0 && data.data.assigneeRecordList[0].groupName) {
                            e.key.approvalGroupDesc = data.data.assigneeRecordList[0].groupName;
                        } else {
                            e.key.approvalGroupDesc = "";
                        }
                        d.resolve();
                    }
                } );
            } else {
                d.resolve();
            }
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            // if (e.dataField == "approvalGroup") {
            //     e.editorOptions.onValueChanged = function (args) {
            //         $log.info('onValueChanged', args);
            //         e.row.data.approvalGroup = args.value;
            //         self.relationDataEdited = true;
            //     };
            // }
        };

        return gridConfig;
    }

    //Find Form Start
    openApprovalGroupFindForm(index) {
        let datagrid = getGridInstance(this.gridListContainer);
        this.gridKey = datagrid.getKeyByRowIndex(index);
        this.gridDataCopyBeforeInserting = angular.copy(this.secGrpToApprRelationGridData);
        this.oldRecord = this.gridKey;
        this.multiSelectFindForm = false;
        openPersonApprovalGroupModal(this, "APPROVAL_FIND_FORM", true, this.multiSelectFindForm);
    }

    openApprovalGroupFindFormToInsertMultiple() {
        // angular.element('#locationQuery').modal('show');
        this.multiSelectFindForm = true;
        openPersonApprovalGroupModal(this, "APPROVAL_FIND_FORM", true, this.multiSelectFindForm);
    }

    approvalGroupClickOk(data) {
        // if (this.multiSelectFindForm) {
        //     this.saveSecGrpToApprRel(data);
        // } else {
        //     this.gridKey.approvalGroup = data[0].approvalGroup;
        //     this.gridKey.approvalGroupDesc = data[0].approvalGroupDesc;
        //     this.gridKey.businessUnit = data[0].businessUnit;
        //     this.gridKey.whoModified = this.userData.loginId;
        //     this.gridKey.dateRevised = this.getCurrentDate();
        //     this.relationDataEdited = true;
        //     this.relationNewRecord = true;
        // }

        this.gridKey.approvalGroup = data.apprGrp;
        this.gridKey.approvalGroupDesc = data.groupName;
        this.gridKey.origBusinessUnit = data.businessUnit;
        this.gridKey.businessUnit = this.userData.businessUnit;
        this.gridKey.whoModified = this.userData.loginId;
        this.gridKey.dateRevised = this.getCurrentDate();
        this.relationDataEdited = true;
        this.relationNewRecord = true;
    }
    //Find Form End

    saveSecGrpToApprRel(data) {
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.newRec = this.selectedRelationIndex;

        let params = {
            "secGrpToApprRelList": [],
            "securityGroup":       null,
            "businessUnit":        this.userData.businessUnit
        };
        for (var i = 0; i < data.length; i++) {
            if (data[i].approvalGroup) {
                var exists = false;
                for (var j = 0; j < this.secGrpToApprRelationGridData.length; j++) {
                    exists = false;

                    if (!this.multiSelectFindForm && this.gridDataCopyBeforeInserting[j].approvalGroup && (this.gridDataCopyBeforeInserting[j].approvalGroup == data[i].approvalGroup)) {
                        exists = true;
                        break;
                    } else if (this.multiSelectFindForm && this.secGrpToApprRelationGridData[j].approvalGroup == data[i].approvalGroup) {
                        exists = true;
                        break;
                    }
                }
                if (!exists) {
                    var secGrpToApprRel = {
                        "gsecToApprGrpPk": this.oldRecord.gsecToApprGrpPk ? this.oldRecord.gsecToApprGrpPk : 0,
                        "securityGroup":   this.domain.currentSelectedRecord.securityGroup,
                        "approvalGroup":   data[i].approvalGroup,
                        "businessUnit":    data[i].businessUnit,
                        "whoModified":     this.userData.loginId,
                        "dateModified":    this.frmtDateDetailedToDate(this.getCurrentDate(), true)
                    };
                    params.secGrpToApprRelList.push(secGrpToApprRel);
                    params.isDeleting = false;
                } else {
                    let warningMessage = this.vari[0].DUPLICATE_APPROVAL_REL_EXIST;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    if (data[i].gsecToApprGrpPk == 0) {
                        this.setParamOnError();
                    } else {
                        this.multiSelectFindForm = false;
                    }
                }
                params.securityGroup = this.domain.currentSelectedRecord.securityGroup;
            } else {
                let warningMessage = this.vari[0].PLEASE_ENTER_VALID_APPROVAL_GROUP;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                exists = true;
                this.setParamOnError();
            }
        }
        if (!exists) {
            this.dataService.updateSecGrpToApprRel(params).then(result => {
                if (result.data.message) {
                    if (result.data.message == "PLEASE_ENTER_VALID_APPROVAL_GROUP") {
                        let warningMessage = this.vari[0].PLEASE_ENTER_VALID_APPROVAL_GROUP;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        if (this.oldRecord.gsecToApprGrpPk != 0) {
                            this.loadSecGrpToApprRelationGridData();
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
                    this.secGrpToApprRelationGridData = result.data.securityGrpToApprRelList;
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

export default acSecurityGroupApprovalRelController;