// LINT_TAG DC47990BC6064976E04F06ACE4D5652525B7B1F24543CE8049C2D7A2A1ED8635
'use strict';
import $log from 'hlog';
import SnParamsController from '../snParams.controller';
import { openOperationFindForm } from '../../../../common/operationFindForm/operationFindForm.controller';


class SnParamsValidationController extends SnParamsController {
    constructor(snParamsTraceableConfigService, dataService, $state, snparamsdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('snParamsTraceableConfig', dataService, snparamsdomain, snParamsTraceableConfigService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = snparamsdomain;
        this.snParamsTraceableConfigService = snParamsTraceableConfigService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("snParamsTraceableConfig tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });


        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );
        
        // $scope.$on('CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED', function(event,arg){
        //     self.changeSelectedRow();
        //  });

    }

    openOperationFindFormModal(){
        openOperationFindForm(this, {}, false);
    }

    selectOperationFind(selectedRows){
        if(selectedRows && selectedRows.length > 0){
            this.domain.selectedListRow.defaultOpcodeConfig = selectedRows[0].operationCode;
        }
    }

    // cleanup ( eventType, event ) {
    //    return this.cleanupHandlerEvent ( eventType, event ) ;
    // }
  
}

export default SnParamsValidationController;
