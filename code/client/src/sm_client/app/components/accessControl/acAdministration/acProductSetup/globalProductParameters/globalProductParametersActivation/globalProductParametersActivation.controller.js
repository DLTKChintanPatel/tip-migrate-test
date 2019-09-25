// LINT_TAG 3F4CD6D7832F18D7C4D3A0E595064702332CC3518EC3373DF4AC0E5613C44E1F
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

        $scope.$on( '$stateChangeStart', function ( event, toState, toParams, fromState, fromParams ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.scope.$emit("SET_WARNING_MESS", self.vari[0].SAVE_DATA_WARNING);
                angular.element('#warningMess').modal('show');
            }
        } );

        if ($stateParams && $stateParams.accessType) {
            this.domain.viewOnly = $stateParams.accessType != "E";
        }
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

    openLoginIdForm() {
        angular.element("#loginIdQuery").modal("show");
        openLoginIdFindForm(this, false);
    }

    loginIdFindFormGridClickOK(selectedRowsData) {
        angular.element("#loginIdQuery").modal("hide");
        if (selectedRowsData && selectedRowsData.length > 0) {
            this.domain.currentSelectedRecord.inactiveUserNotify = selectedRowsData[0].loginId;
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
