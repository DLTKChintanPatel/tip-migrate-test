// LINT_TAG 47DD524FF5596013CA44649DB13AC603E17894A852468E28C603DF69B698E848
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
        return this.handleSupplierAccess();
    }

    cancelData() {

    }

    setRecord(record){
        this.domain.currentSelectedLoginIdRecord = record;
        this.Scope.$broadcast('LOGIN_ID_RECORD_CHANGED');
    }

    handleSupplierAccess() {
        const supplierAccessPromises = [];

        if (this.domain.newSupplierAccessList && this.domain.newSupplierAccessList.length) {
            const supplierAccessSavePromise = this.loginIdService.addSupplierAccess(this.domain.newSupplierAccessList);
            supplierAccessPromises.push(supplierAccessSavePromise);
        }

        if (this.domain.deletedSupplierAccessList && this.domain.deletedSupplierAccessList.length) {
            const supplierAccessDeletePromise = this.loginIdService.deleteSupplierAccess(this.domain.deletedSupplierAccessList);
            supplierAccessPromises.push(supplierAccessDeletePromise);
        }

        this.domain.newSupplierAccessList = [];
        this.domain.deletedSupplierAccessList = [];

        return Promise
            .all(supplierAccessPromises)
            .then(() => {
                const needUpdateDefault = this.domain.defaultSupplier.original &&
                    this.domain.defaultSupplier.current &&
                    this.domain.defaultSupplier.original.acIdSupplierRelPk !== this.domain.defaultSupplier.current.acIdSupplierRelPk &&
                    !this.domain.defaultSupplier.current.new;

                if (needUpdateDefault) {
                    this.loginIdService.setDefaultLoginIdSupplierAccess(this.domain.defaultSupplier.requestData);
                }
            })
    }
}

export default LoginIdController;
