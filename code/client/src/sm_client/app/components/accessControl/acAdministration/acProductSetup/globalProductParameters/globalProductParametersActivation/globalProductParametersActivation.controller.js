// LINT_TAG D9CA7119CA3E87239BF81D4745A03A7CA5DF66888BE817585A97A035D4742B2D
'use strict';
import $log from 'hlog';
import globalProductParametersController from '../globalProductParameters.controller';
import { openLoginIdFindForm } from '../../../../../common/loginIdFindForm/loginIdFindForm.controller';

class globalProductParametersActivationController extends globalProductParametersController {
    constructor(globalProductParametersActivationService, dataService, $state, globalproductparametersdomain, $stateParams, $q, $scope, $timeout) {
        super('globalProductParametersActivation', dataService, globalproductparametersdomain, globalProductParametersActivationService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = globalproductparametersdomain;
        this.globalProductParametersActivationService = globalProductParametersActivationService;
        this.userData = this.dataService.getUser().getUserData();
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
            this.domain.currentSelectedRecord.restrictAccessId = selectedRowsData[0].loginId;
            this.domain.recordIsEdited();
        }
    }

    transactionLogWarning() {
        if (this.domain.currentSelectedRecord.enableExternalTransLogging == 'T') {
            this.warningMessage = this.vari[0].ENABLE_TRANSACTION_LOG_WARNING_MESSAGE;
            angular.element('#globalActivationWarningModal').modal('show');
        }
    }
}

export default globalProductParametersActivationController;
