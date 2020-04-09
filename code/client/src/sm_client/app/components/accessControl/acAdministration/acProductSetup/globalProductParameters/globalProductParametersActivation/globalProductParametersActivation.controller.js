// LINT_TAG 4850025813074780C83828C1057599FDE6BE4C77812BC6B59C319C7ED4352E9E
'use strict';
import $log from 'hlog';
import globalProductParametersController from '../globalProductParameters.controller';
import { openLoginIdFindForm } from '../../../../../common/loginIdFindForm/loginIdFindForm.controller';

class globalProductParametersActivationController extends globalProductParametersController {
    constructor(globalProductParametersActivationService, dataService, $state, globalproductparametersdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('globalProductParametersActivation', dataService, globalproductparametersdomain, globalProductParametersActivationService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.scope = $scope;
        this.timeout = $timeout;
        this.domain = globalproductparametersdomain;
        this.globalProductParametersActivationService = globalProductParametersActivationService;
        this.userData = this.dataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        let self = this;

        if ( !this.domain.currentSelectedRecord || !this.domain.currentSelectedRecord.gsetupSn) {
            this.getGSetup();
        }
        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            // if(self.record.securityGroup && self.record.securityGroup != ""){
            //     self.saveSecurityGroup(self.record);
            // }else{
            //     self.scope.$emit("SET_WARNING_MESS",self.vari[0].ENTER_SECURITY_GROUP);
            //     angular.element('#warningMess').modal('show');
            // }
        } );

        // $scope.$on( '$stateChangeStart', function ( event, toState, toParams, fromState, fromParams ) {
        //     if ( self.domain.recordEdited ) {
        //         event.preventDefault();
        //         self.scope.$emit("SET_WARNING_MESS", self.vari[0].SAVE_DATA_WARNING);
        //         angular.element('#warningMess').modal('show');
        //     }
        // } );
    }

    getGSetup() {
        let params = {
        };
        this.dataService.getGSetup(params)
            .then(result => {
                $log.info("getGSetup results: ", result);
                if (result.data.message) {
                    this.warningMessage = result.data.message;
                    angular.element('#globalActivationWarningModal').modal('show');
                } else {
                    if (result.data.gsetupSn) {
                        this.domain.currentSelectedRecord = result.data;
                    } else {
                        this.secGrpToSprTypeRelationGridData = [];
                    }
                    this.domain.currentSelectedRecordOriginal = angular.copy(this.domain.currentSelectedRecord);
                }
            });
    }

    openLoginIdForm(whereFrm) {
        angular.element("#loginIdQuery").modal("show");
        this.loginIdFindFormCalledFrm = whereFrm;
        openLoginIdFindForm(this, false);
    }

    loginIdFindFormGridClickOK(selectedRowsData) {
        angular.element("#loginIdQuery").modal("hide");
        if (selectedRowsData && selectedRowsData.length > 0) {
            if (this.loginIdFindFormCalledFrm == 'notifyUser') {
                this.domain.currentSelectedRecord.inactiveUserNotify = selectedRowsData[0].loginId;
            } else if (this.loginIdFindFormCalledFrm == 'restrictUser') {
                this.domain.currentSelectedRecord.restrictAccessId = selectedRowsData[0].loginId;
            }
            this.domain.recordIsEdited();
        }
    }

    transactionLogWarning() {
        if (this.domain.currentSelectedRecord.enableExternalTransLogging == 'T') {
            this.warningMessage = this.vari[0].ENABLE_TRANSACTION_LOG_WARNING_MESSAGE;
            angular.element('#globalActivationWarningModal').modal('show');
        }
    }

    validateMaxRecordCount () {
        if (!this.domain.currentSelectedRecord.maxRecordCount || (this.domain.currentSelectedRecord.maxRecordCount <= 0 && this.domain.currentSelectedRecord.maxRecordCount != -1)) {
            this.messageDialogBoxService.show(this.getVariMessage('PLEASE_ENTER_A_VALID_RECORD_COUNT_VALUE_BEFORE_CONTINUING'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.domain.currentSelectedRecord.maxRecordCount = -1;
                this.timeout(() => {
                    $('#maxRecordCount').focus();
                }, 0);
            });
        }
    }
}

export default globalProductParametersActivationController;
