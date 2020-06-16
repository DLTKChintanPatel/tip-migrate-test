// LINT_TAG BF55E20CC2922DCA39EE6D81EFC685573E4400A82A0C9C18E3C48FD9A074A53D
'use strict';
import $log from 'hlog';
import RiWarningController from '../riWarning.controller';
import GridController from '../../../../grid/grid.controller';
import { openLoginIdFindForm } from '../../../../common/loginIdFindForm/loginIdFindForm.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../../../../grid/grid.controller';

class RiWarningRecipientController extends RiWarningController {
    constructor(dataService, riWarningDomain, riWarningService, riWarningRecipientService, $state, $stateParams, $q, $scope, $timeout, $compile, messageDialogBoxService) {
        super('riwarningrecipient', dataService, riWarningDomain, riWarningService, $state, $stateParams, $q, $scope, $timeout);
        this.domain = riWarningDomain;
        this.scope = $scope;
        this.$compile = $compile;
        this.dataService = dataService;
        this.riWarningRecipientService = riWarningRecipientService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        $scope.$on('tip:logout', () => {
            $log.info("riClauseToCommon tip:logout");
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

        this.isCreatingNewRecipient = false;
        this.isDataModified = false;
        this.btnState = {
            "disableNew":    false,
            "disableDel":    true,
            "disableOk":     true,
            "disableCancel": true
        };

        this.queryData = {};
        this.tRIWarningOptions = {};
        this.selectedRelation = {};
        this.selectedRelationIndex = 0;

        this.gridContainer = this.enums.RI_WARNING_RECIPIENT_GRID_CONTAINER;
        // this.riWarningRecipientGenericName = this.enums.RI_WARNING_RECIPIENT_GENERIC_NAME;
        // this.riWarningRecipientGridConfig = this.riWarningRecipientListGridConfig(this);

        this.gridData = [];
        this.isScreenReadOnly = this.domain.accessType != 'E';
        this.loadGridData(this);
    }

    dataChanged() {
        this.isDataModified = true;
        this.btnState = {
            "disableNew":    false,
            "disableDel":    false,
            "disableOk":     false,
            "disableCancel": false
        };
    }

    loadGridData(self) {
        this.gridConfig = this.getGridConfig(self);
        this.btnState.disableDel = false;
        let params = {
            "businessUnit":  this.userData.businessUnit,
            "agentType":     "RIWARNING",
            "interfaceType": "REPORTS"
        };

        this.dataService.getAgentDetail(params).then(data => {
            if (data.data.agentInfoList && data.data.agentInfoList.length > 0) {
                this.queryData = angular.copy(data.data.agentInfoList[0]);
                this.tRIWarningOptions = angular.copy(data.data.agentInfoList[0].agentOptions['TRIWarningOptions.Data']);
                this.dataService.getLoginIdDetailList({ "loginids": this.tRIWarningOptions.EmailRecipient.split(';') }).then(data => {
                    this.gridData = angular.copy(data.data.loginIdList);
                    this.originalGridData = angular.copy(data.data.loginIdList);
                    if (data.data.loginIdList.length > 0) {
                        this.btnState.disableDel = false;
                        this.selectedRelation = this.gridData[0];
                        this.selectedRelationIndex = 0;
                    }
                });
            } else {
                this.originalGridData = [];
                this.gridData = [];
                this.tRIWarningOptions = {};
            }
        });
    }

    getGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        let gridColumns = self.riWarningRecipientService.getGridColumns(this.vari[0]);
        gridConfig.columns = gridColumns;
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !this.isScreenReadOnly
        };

        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };

        gridConfig.onContentReady = (e) => {
            if (self.gridData.length > 0) {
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
            self.selectedRelationIndex = self.gridData.indexOf(e.selectedRowsData[0]);
            self.selectedRelation = self.gridData[self.selectedRelationIndex];
        };

        gridConfig.onCellClick = (e) => {
            if (self.isDataModified == false) {
                if (e.data) {
                    self.selectedRecordIndex = self.gridData.indexOf(e.data);
                    e.component.selectRowsByIndexes(self.selectedRecordIndex);
                }
                self.selectedRelationOriginalData = angular.copy(self.selectedRelation);
            } else {
                e.cancel = true;
            }
        };

        gridConfig.onEditingStart = (e) => {
            var index = self.gridData.indexOf(e.data);
            if (self.isDataModified == true && index != self.selectedRelationIndex) {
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
                if (col.dataField === 'loginId' && !self.isScreenReadOnly) {
                    col.cellTemplate = (container, options) => {
                        if (options.data.loginId) {
                            container.append(`${options.data.loginId} `);
                        } else {
                            container.append(`${""} `);
                        }
                        container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-click="vm.lookupAssignedTo()"></i>`)(self.scope));
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.loginId,
                                "inputAttr": {
                                    'style': "text-transform: lowercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value.toLowerCase() : '');
                                    self.isDataModified = true;
                                }
                            });
                        let template = "";
                        template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.lookupAssignedTo(  )">`;
                        template += `</i>`;
                        cellElement.append(self.$compile(template)(self.scope));
                    };
                    col.validationRules = [
                        {
                            "type":    "required",
                            "message": self.vari[0].ENTER_VALID_LOGIN_ID
                        },
                    ];
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            // if (e.dataField == "loginId") {
            //     e.editorOptions.onValueChanged = function (args) {
            //         e.row.data.loginId = args.value;
            //         self.isDataModified = true;
            //     };
            // }
        };

        return gridConfig;
    }

    lookupAssignedTo() {
        openLoginIdFindForm(this, false);
        angular.element('#loginIdQuery').modal('show');
    }

    loginIdFindFormGridClickOK(rows) {
        angular.element('#loginIdQuery').modal('hide');
        if (rows && rows[0] && rows[0].loginId) {
            if (rows[0].email == null || !this.isEmailValid(rows[0].email)) {
                let warningMessage = this.getVariMessage("THIS_LOGIN_ID_IS_NOT_ASSOCIATED_WITH_A_VALID_EMAIL_ADDRESS_DO_YOU_WISH_TO_CONTINUE");
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OKCANCEL).then(res => {
                    if (res == this.enums.MESSAGE_DIALOG_BOX.OK) {
                        this.addEditRowInDataGrid(rows[0]);
                    } else {
                        this.isCreatingNewRecipient = false;
                    }
                });
            } else if (rows[0].receiveRiEmail == null || rows[0].receiveRiEmail == 'F') {
                let warningMessage = this.getVariMessage("THIS_LOGIN_ID_IS_NOT_CONFIGURED_TO_RECEIVE_EMAILS_FROM_RI_DO_YOU_WISH_TO_CONTINUE");
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OKCANCEL).then(res => {
                    if (res == this.enums.MESSAGE_DIALOG_BOX.OK) {
                        this.addEditRowInDataGrid(rows[0]);
                    } else {
                        this.isCreatingNewRecipient = false;
                    }
                });
            } else {
                this.addEditRowInDataGrid(rows[0]);
            }
        } else {
            this.isCreatingNewRecipient = false;
        }
    }

    addEditRowInDataGrid(row) {
        this.dataChanged();
        let newRelation = {
            "loginId":   row.loginId,
            "firstName": row.firstName,
            "lastName":  row.lastName
        };
        if (!this.isCreatingNewRecipient) {
            this.gridData[this.selectedRelationIndex] = newRelation;
        } else {
            this.gridData.push(newRelation);
            this.selectedRelationIndex = this.gridData.length - 1;
            this.selectedRelation = this.gridData[this.gridData.length - 1];
            let dataGrid = getGridInstance(this.gridContainer);
            dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
        }
    }

    isEmailValid(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    addNewRecipient() {
        this.isCreatingNewRecipient = true;
        this.lookupAssignedTo();
    }

    cancelRecipientChanges() {
        this.gridData = angular.copy(this.originalGridData);
        if (this.gridData.length > 0) {
            this.selectedRelationIndex = 0;
            this.selectedRelation = this.gridData[this.selectedRelationIndex];
            let dataGrid = getGridInstance(this.gridContainer);
            dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
        }
        this.isCreatingNewRecipient = false;
        this.isDataModified = false;
        this.btnState = {
            "disableNew":    false,
            "disableDel":    false,
            "disableOk":     true,
            "disableCancel": true
        };
    }

    saveRecipientChanges() {
        let recipientList = [];
        for (let i = 0; i < this.gridData.length; ++i) {
            recipientList.push(this.gridData[i].loginId);
        }
        let agentOptionsJson = {
            "TRIWarningOptions.Data": {
                "EmailRecipient":   recipientList.join(";"),
                "ScheduleInterval": this.tRIWarningOptions.ScheduleInterval,
                "ScheduleType":     this.tRIWarningOptions.ScheduleType,
                "LogFileSize":      this.tRIWarningOptions.LogFileSize,
                "AdminLoginId":     this.tRIWarningOptions.AdminLoginId,
                "ErrorLoggingName": this.tRIWarningOptions.ErrorLoggingName,
                "PageContent":      this.tRIWarningOptions.PageContent
            }
        };
        let agentOptionsString = JSON.stringify(agentOptionsJson);
        let params = {
            "agentStatusPk":  this.queryData.agentStatusPk,
            "businessUnit":   this.userData.businessUnit,
            "agentOptions":   agentOptionsString,
            "updateSchedule": true,
            "updateOptions":  false
        };
        this.dataService.saveAgentsInfo(params)
            .then(result => result.data)
            .then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.isCreatingNewRecipient = false;
                    this.isDataModified = false;
                    this.btnState = {
                        "disableNew":    false,
                        "disableDel":    false,
                        "disableOk":     true,
                        "disableCancel": true
                    };
                    this.originalGridData = angular.copy(this.gridData);
                    this.tRIWarningOptions = angular.copy(data.agentInfo.agentOptions['TRIWarningOptions.Data']);
                }
            });
    }

    deleteRecipient() {
        this.dataChanged();
        this.removeFromRecipientGrid();
    }

    removeFromRecipientGrid() {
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
                    this.btnState.disableDel = true;
                    this.selectedRelationIndex = 0;
                    this.selectedRelation = {};
                }
            }
        }
    }
}

export default RiWarningRecipientController;
