// LINT_TAG 9398B18F0EF4439CAD24BAA026FF1ECAEC39CD25A332FE47DF5EC0FBC5D5C302
'use strict';
import $log from 'hlog';
import ComponentController from '../../../../../components/components.controller';
import { openLoginIdFindForm } from '../../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openLocationFindForm } from '../../../../common/locationFindForm/locationFindForm.controller';
import { openWorkCenterFindForm } from '../../../../common/workCenterFind/workCenterFind.controller';
import { openAssetNumberFindForm } from '../../../../common/assetNumberFindForm/assetNumberFindForm.controller';
import { openWorkOrderFindForm } from '../../../../common/workOrderFindForm/workOrderFindForm.controller';
import { openFactoryFindForm } from '../../../../common/factoryFindForm/factoryFindForm.controller';
import { openProgramFindForm } from '../../../../common/programFindForm/programFindForm.controller';

class issuedToUpdateController extends ComponentController {
    constructor(issuedToUpdateService, dataService, $state, $stateParams, $q, $scope, messageDialogBoxService, $timeout) {
        super('issuedtoUpdate', dataService, $state, $q, $scope);

        this.dataService = dataService;
        this.vari = this.dataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', (event) => {
            this.removeOrAddListeners(false);
            let doLogout = this.cleanup('tip:logout');
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        this.scope = $scope;
        this.issuedToUpdateService = issuedToUpdateService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.record = [];
        this.userData = this.dataService.getUser().getUserData();
        this.activate();
        this.domain = {};
        this.domain.queryData = {};
        this.domain.header = {};
        this.checkStockRoom(this.userData);
        this.domain.invalidPassword = true;
        this.domain.header.loginId = this.userData.loginId;
        this.domain.header.firstName = this.userData.firstName;
        this.domain.header.lastName = this.userData.lastName;
        this.domain.header.deptNum = this.userData.deptNum;
        this.domain.header.workShift = this.userData.workShift;
        this.viewOnly = false;
        if ( this.userData.gtData.gtAccessMap.GTfrmGtIssuedToUpdate233 && this.userData.gtData.gtAccessMap.GTfrmGtIssuedToUpdate233.accessType != "E") {
            this.viewOnly = true;
        }
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");
        this.workCenterMRUValues = this.dataService.getMRUList("workCenterMRU");
        this.init();
        this.domain.requestingEmployee = {
            ...this.domain.header
        };
    }

    init() {
        this.domain.statusList = [ 'OE' ];
        this.selectTool = false;
        this.domain.gtSetup = {};
        this.requestingEmployee = {};
        this.invalidHeader = true;
        if (this.objectIsEmpty(this.domain.gtSetup) || this.domain.gtSetup.gtType) {
            this.getGtType();
        }
    }

    activate() {
        $('#loginId').focus();
        // let params = {
        //      businessUnit: this.userData.businessUnit
        // };
        // this.dataService.listissuetoUpdate( params )
        //     .then( data => {
        //         $log.info( 'listissuetoUpdate: ', data );
        //         if ( data.data.message ) {
        //             this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
        //             angular.element('#warningMesslistAssetRepairQuery').modal('show');
        //         } else {
        //             this.domain.originalGridData = data.data.gtToolUseList;
        //             this.domain.queryData=data.data.gtToolUseList[0];
        //             this.domain.queryData.isNew=false;
        //             this.domain.currentRecordIndex = null;
        //             this.domain.currentSelectedRecord = null;
        //         }
        //     } );
    }

    getRequestEmployee() {
        if (!this.domain.header.loginId == null || !this.domain.header.loginId == '') {
            let params = {
                "loginId":      this.domain.header.loginId,
                "businessUnit": this.userData.businessUnit
            };

            this.issuedToUpdateService.getLoginIdList(params).then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else if ( !data.loginIdList || data.loginIdList.length == 0) {
                    this.domain.header = {};
                    this.domain.requestingEmployee = {};
                    this.validateEmployee();
                } else {
                    this.domain.requestingEmployee = data.loginIdList[0];
                    this.domain.header = {
                        ...this.domain.requestingEmployee
                    };

                    this.validateEmployee();
                    if (this.domain.requestingEmployee.loginId) {
                        this.promptForPassword();
                    }
                }
            });
        } else {
            this.validateEmployee();
        }
    }

    requestEmployeeChanged() {
        this.domain.requestingEmployee = {};
        this.domain.invalidPassword = true;
        this.domain.header = {
            ...this.domain.header,
            "firstName": '',
            "lastName":  '',
            "deptNum":   '',
            "workShift": ''
        };
    }

    listissuetoUpdate(params) {
        return this.dataService.listissuetoUpdate(params).then(result => result.data);
    }

    clearQuery() {
        $log.info('clearQuery');
        this.domain.queryData = {};
        this.domain.queryData.commentsOutText = "";
        this.queryData = [];
        this.selectTool = false;
    }

    saveData(warningAccepted = []) {
        if (this.domain.queryData.workOrder) {
            this.dataService.addMRUEntry('workOrderMRU', this.domain.queryData.workOrder);
        }
        if (this.domain.queryData.workCenter) {
            this.dataService.addMRUEntry('workCenterMRU', this.domain.queryData.workCenter);
        }
        let params = {
            "transactionList": [ this.domain.queryData ],
            "gtType":          this.userData.gtData.gtype,
            "stockRoom":       this.userData.gtData.stockRoom,
            "employee":        this.domain.header.loginId,
            "warningAccepted": warningAccepted,
            "businessUnit":    this.userData.businessUnit
        };

        this.issuedToUpdateService.saveGtIssuedToUpdate(params).then(result => {
            if (result.message) {
                this.showWarningMessage(result.message);
            } else if (!this.objectIsEmpty(result.failsList)) {
                this.validateIssuedToUpdateServerSide(result.failsList);
            } else {
                this.clearQuery();
            }
        });
    }

    validateIssuedToUpdateServerSide(failsList) {
        let mapFieldToTools = {};
        let preventList = [];
        let preventToolList = [];
        this.fieldLabels = {
            "locationCode": this.vari[0].LOCATION_CODE,
            "workOrder":    this.vari[0].WORK_ORDER,
            "workCenter":   this.vari[0].WORK_CENTER
        };
        for (let tool in failsList) {
            let fails = failsList[tool];
            for (let field in fails) {
                if (fails[field] != this.enums.VALIDATION_TYPE.LOOKUP) {
                    if (!preventList.includes(field)) {
                        preventList.push(field);
                    }
                    if (!preventToolList.includes(tool)) {
                        preventToolList.push(tool);
                    }
                    continue;
                }
                if (!mapFieldToTools[field]) {
                    mapFieldToTools[field] = [];
                }
                mapFieldToTools[field].push(tool);
            }
        }
        if (preventList.length) {
            let message = this.getVariMessage('ENTER_VALID_VARIABLE');
            message = message.replace('%1%', preventList.map(field => this.fieldLabels[field]).join(', '));
            this.showWarningMessage(message).then(res => angular.element('#' + preventList[0] + 'IssuedToUpdateId').focus());
        } else if (Object.keys(mapFieldToTools).length) {
            let failsListTool = Object.keys(mapFieldToTools);
            this.showNextWarningMessage(0, failsListTool, mapFieldToTools);
        }
    }

    showNextWarningMessage(index, failList, mapFieldToTools, acceptedWarnings = []) {
        if (index == failList.length) {
            this.saveData(acceptedWarnings);
            return;
        }
        let field = failList[index];
        let message = this.getVariMessage('YES_NO_VARIABLE');
        message = message.replace('%1%', this.fieldLabels[field]);
        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                acceptedWarnings.push(field);
                this.showNextWarningMessage(index + 1, failList, mapFieldToTools, acceptedWarnings);
            } else {
                angular.element('#' + field + 'IssuedToUpdateId').focus();
            }
        });
    }

    checkAssetNumberValidity() {
        let params = {
            "toolNum":      this.domain.queryData.toolNum,
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getAssetNumberList(params).then(data => {
            if (data.data.gtMasterResponseList.length == 0) {
                let message = this.vari[0].PLEASE_ENTER_A_VALID_ASSET_NUMBER_1_BEFORE_CONTINUING;
                message = message.replace('%1%', this.domain.queryData.toolNum);
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then( res => this.clearQuery());
            } else {
                this.getGtToolUse();
            }
        });
    }

    openLoginIdFindForm() {
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this);
    }

    loginIdFindFormGridClickOK(rowData) {
        angular.element('#loginIdQuery').modal('hide');
        this.domain.header = rowData[0];
        this.domain.requestingEmployee = {
            ...this.domain.header
        };
    }

    openAssetNumberFindForm() {
        angular.element('#assetNumberQuery').modal('show');

        let statusList = this.domain.statusList;
        let gtData = {
            "gtype":     this.userData.gtData.gtype,
            "stockRoom": this.userData.gtData.stockRoom,
            "readOnly":  true
        };
        openAssetNumberFindForm(this, false, gtData, {
            "statusList": [ ...statusList ]
        });
    }

    assetNumberFindFormGridClickOK(rowData) {
        angular.element('#assetNumberQuery').modal('hide');
        this.domain.queryData.toolNum = rowData[0].toolNum;
    }

    openLocationFindForm() {
        angular.element('#locationQuery').modal('show');
        openLocationFindForm(this);
    }

    locationFindFormGridClickOK(rowData) {
        angular.element('#locationQuery').modal('hide');
        this.domain.queryData.locationCode = rowData[0].locateCode;
    }

    openWorkCenterFindForm() {
        openWorkCenterFindForm(this);
    }

    openWorkOrderFindForm() {
        angular.element('#WorkOrderFind').modal('show');
        openWorkOrderFindForm(this);
    }

    selectWorkOrderFind(rowData) {
        angular.element('#WorkOrderFind').modal('hide');
        this.domain.queryData.workOrder = rowData.workOrder;
    }

    openProgramCodeFindForm() {
        angular.element('#programQuery').modal('show');
        openProgramFindForm(this);
    }

    programFindFormGridClickOK(rowData) {
        angular.element('#programQuery').modal('hide');
        this.domain.queryData.programCode = rowData[0].programCode;
    }

    openFactoryFindForm() {
        openFactoryFindForm(this);
    }

    workCenterFindFormGridClickOK(rowData) {
        angular.element('#workCenterQuery').modal('hide');
        if (rowData && rowData.workCenter) {
            this.domain.queryData.workCenter = rowData.workCenter;
        }
    }

    factoryFindFormGridClickOK(rowData) {
        angular.element('#factoryQuery').modal('hide');
        this.domain.queryData.factoryCode = rowData[0].factoryCode;
    }

    SaveOrUpdateIssuetoUpdate(params) {
        return this.dataService.SaveOrUpdateIssuetoUpdate(params).then(result => result.data);
    }

    getGtToolUse() {
        if (this.domain.queryData.toolNum != null && this.domain.queryData.toolNum != '') {
            let params = {
                "toolNum":       this.domain.queryData.toolNum,
                "gtype":         this.userData.gtData.gtype,
                "toolNumStatus": 'O',
                "businessUnit":  this.userData.businessUnit
            };
            this.issuedToUpdateService.getGtToolUse(params).then(result => {
                if (result.message) {
                    this.showWarningMessage(result.message);
                } else if (result.gtToolUse == null) {
                    let message = this.vari[0].PLEASE_ENTER_A_VALID_ASSET_NUMBER_1_BEFORE_CONTINUING;
                    message = message.replace('%1%', this.domain.queryData.toolNum);
                    this.showWarningMessage(message).then(res => this.clearQuery() );
                } else {
                    let memoParams = {
                        "moduleType":   "GT",
                        "rStatus":      "A",
                        "businessUnit": this.userData.businessUnit,
                        "mtsn":         result.gtToolUse.toolUseOutMtsn
                    };
                    this.dataService.getMemoText(memoParams).then(res => {
                        if (!res.data.message) {
                            this.domain.queryData.commentsOutText = res.data.text;
                            this.domain.queryData.gtToolUsePk = result.gtToolUse.gtToolUsePk;
                            this.domain.queryData.locationCode = result.gtToolUse.issuedToLocation;
                            this.domain.queryData.factoryCode = result.gtToolUse.factoryCode;
                            this.domain.queryData.workCenter = result.gtToolUse.workCenter;
                            this.domain.queryData.workOrder = result.gtToolUse.workOrder;
                            this.domain.queryData.programCode = result.gtToolUse.programCode;
                            this.domain.queryData.custodian = result.gtToolUse.outEmployee;
                            this.domain.queryData.gtMasterPk = result.gtMaster.gtMasterPk;
                            this.domain.queryData.location = result.gtMaster.location;
                            this.selectTool = true;
                        }
                    });
                }
            });
        }
    }

    getGtType() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "gtType":       this.userData.gtData.gtype
        };
        this.issuedToUpdateService.getGtType(params).then(data => {
            this.domain.gtSetup = data.gtType;
        });
    }

    showWarningMessage(message) {
        return this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    allowCreate() {
        return this.domain.queryData.toolNum && this.domain.queryData.toolNum.length;
    }

    validateEmployee() {
        if (this.domain.gtSetup.employeeValidateTrans == 'T' && this.objectIsEmpty(this.domain.requestingEmployee)) {
            this.showWarningMessage('ENTER_VALID_LOGINID').then(res => {
                this.invalidHeaderEmp();
            }).catch(err => {
                this.invalidHeaderEmp();
            });
        } else if (this.domain.gtSetup.employeeValidate == this.enums.VALIDATION_TYPE.OFF) {
            this.domain.invalidHeader = false;
        } else if (this.domain.gtSetup.employeeValidate == this.enums.VALIDATION_TYPE.NULL_ALLOW && (this.domain.header.loginId == null || this.domain.header.loginId == '')) {
            this.domain.invalidHeader = false;
        } else {
            if (this.objectIsEmpty(this.domain.requestingEmployee)) {
                if (this.domain.gtSetup.employeeValidate != this.enums.VALIDATION_TYPE.LOOKUP) {
                    this.showWarningMessage('ENTER_VALID_LOGINID').then(res => {
                        this.invalidHeaderEmp();
                    }).catch(err => {
                        this.invalidHeaderEmp();
                    });
                } else {
                    this.messageDialogBoxService.show('THE_REQUESTING_EMPLOYEE_IS_NOT_A_VALID_LOGIN_ID_DO_YOU_WISH_TO_CONTINUE',
                        this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
                        if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.domain.invalidHeader = false;
                        } else {
                            this.invalidHeaderEmp();
                        }
                    }).catch(err => {
                        this.invalidHeaderEmp();
                    });
                }
            }
        }
    }

    invalidHeaderEmp() {
        this.domain.invalidHeader = true;
        this.domain.header = {};
        this.domain.requestingEmployee = {};
        angular.element('#loginId').focus();
    }

    promptForPassword() {
        if (this.domain.gtSetup.employeeValidateTrans == 'T' && this.domain.gtSetup.promptPasswd == 'T' && this.userData.loginId != this.domain.requestingEmployee.loginId) {
            angular.element("#authenticationModal").modal("show");
        }
    }

    validatePassword() {
        let params = {
            "loginId":  this.domain.requestingEmployee.loginId,
            "password": this.domain.requestingEmployee.password
        };

        this.issuedToUpdateService.validatePassword(params).then(data => {
            angular.element("#authenticationModal").modal("hide");
            let warningMessage = null;
            if (data.message) {
                warningMessage = this.getVariMessage(data.message);
            } else if (!data.isValid) {
                warningMessage = this.getVariMessage("PLEASE_ENTER_A_VALID_LOGIN_PASSWORD_COMBINATION");
            } else {
                this.domain.invalidPassword = false;
            }

            if (warningMessage) {
                this.domain.requestingEmployee.password = null;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                    angular.element('#loginId').focus();
                });
            }
        });
    }

    closePasswordValidationModal() {
        angular.element("#authenticationModal").modal("hide");
        angular.element('#loginId').focus();
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.readOnly = 'false';
        editorConfig.bindingOptions = {
            "value":    'vm.domain.queryData.commentsOutText',
            "readOnly": 'vm.viewOnly',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export default issuedToUpdateController;
