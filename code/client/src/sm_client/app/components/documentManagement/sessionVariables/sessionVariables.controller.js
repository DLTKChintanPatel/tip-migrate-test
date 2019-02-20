// LINT_TAG E449182C07396CA012C3F2F41DD37BEF3B3EDF9E77A9B108D310231D404D0266
'use strict';
import $log from 'hlog';
import documentManagementController from '../documentManagement.controller';
import { openDmTypeFindForm } from '../../common/dmTypeFindForm/dmTypeFindForm.controller.js';

class SessionVariablesController extends documentManagementController {
    constructor(sessionVariablesService, dataService, $state, documentManagementdomain, $stateParams, $q, $scope, $compile, $location, $timeout) {
        super('sessionVariables', dataService, documentManagementdomain, sessionVariablesService, $state, $stateParams, $q, $scope, $compile, $timeout, $location);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.sessionVariablesService = sessionVariablesService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        if(this.domain.getSessionVariables()){
            this.sessionVar = angular.copy(this.domain.getSessionVariables());
        }else{
           this.defaultVars(); 
        }

        $scope.$on('tip:logout', (event) => {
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
    }

    updateSessionVars(){
        if(this.sessionVar.enableRev ==='T'){
            if(this.validateRevision()){
                if(this.sessionVar.dmType){
                    this.validateType();
                }else{
                    this.domain.setSessionVariables(this.sessionVar);
                }
            }else{
                this.warningMessage = this.vari[0].DM_REVISION_NOT_FORMATTED_CORRECTLY;
                angular.element('#sessionVariable').modal('show');
            }
        }
        if(this.sessionVar.dmType){
            this.validateType();
        }else{
            this.domain.setSessionVariables(this.sessionVar);
        }

    }

    validateType(){
        let params = {
            businessUnit: this.userData.businessUnit,
            dmType: this.sessionVar.dmType,
        }
        this.dataService.getDmType(params).then(data => {
            if (data.data.message) {
                this.warningMessage = this.vari[0].data.message;
                angular.element("#sessionVariable").modal("show");
            } else {
                if(data.data.dmType){
                    this.domain.setSessionVariables(this.sessionVar);
                } else {
                    this.warningMessage = this.vari[0].ENTER_VALID_DM_TYPE;
                    angular.element("#sessionVariable").modal("show");
                }
                
            }
        }); 
    }

    validateRevision(){
        var validRevision = false;
        if(this.sessionVar.initalRev){
            var fst = this.sessionVar.initalRev.slice(0,1);
            if(!isNaN(fst)){
                if (this.sessionVar.initalRev.match(/[a-z]/i)) {
                    validRevision = true;
                } 
            } else {
                validRevision = false
            }
        }

        return validRevision;
    }

    defaultVars(){
        this.sessionVar = {
            enable: 'F',
            dmType: null,
            enableRev: 'F',
            initalRev: null
        }
    }
 
}

export default SessionVariablesController;