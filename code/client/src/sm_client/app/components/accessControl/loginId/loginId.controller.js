// LINT_TAG CE8B3C28C965CE494C891AC58586F9CE57AEE3D2B11C09893C6841ABE6E04D38
'use strict';
import $log from 'hlog';
import ComponentController from './../../components.controller';

class LoginIdController extends ComponentController {
    constructor ( name, dataService, loginIdDomain, loginIdService, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope );
        this.domain = loginIdDomain;
        this.Scope = $scope;
        this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.loginIdService = loginIdService;
        this.vari = this.dataService.returnLanguage();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        $scope.$on('tip:logout', (event) => {
            $log.info("LoginIdController tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

    }

    firstRecord() {

    }

    prevRecord() {

    }

    nextRecord() {

    }

    lastRecord() {

    }

    createNewLoginId() {

    }

    deleteLoginId() {

    }

    saveData() {

    }

    cancelData() {

    }

    setRecord(record){
        this.domain.currentSelectedLoginIdRecord = record;
        this.Scope.$broadcast('LOGIN_ID_RECORD_CHANGED');
    }
}

export default LoginIdController;
