// LINT_TAG 5155C0EE9C8CC4B7D4F7B91CD6DD7B7339B3C9FD9569012BC2EB09F00D8F035D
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
        this.Scope.$broadcast('LOGIN_ID_SAVE_CHANGES');
    }

    cancelData() {

    }

    setRecord(record){
        this.domain.currentSelectedLoginIdRecord = record;
        this.Scope.$broadcast('LOGIN_ID_RECORD_CHANGED');
    }
}

export default LoginIdController;
