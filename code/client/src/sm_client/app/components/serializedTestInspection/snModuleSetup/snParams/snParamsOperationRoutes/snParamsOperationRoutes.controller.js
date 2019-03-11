// LINT_TAG A33182EA7F3E5868BB6FEA6A09294BED7043796A812659BA9CDE7F4A959FFB1D
'use strict';
import $log from 'hlog';
import SnParamsController from '../snParams.controller';
import { openOperationFindForm } from '../../../../common/operationFindForm/operationFindForm.controller';

class SnParamsOperationRoutesController extends SnParamsController {
    constructor(snParamsOperationRoutesService, dataService, $state, snparamsdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('snParamsOperationRoutes', dataService, snparamsdomain, snParamsOperationRoutesService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = snparamsdomain;
        this.snParamsOperationRoutesService = snParamsOperationRoutesService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService
        this.opCodeFfFrom = "";
        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("snParamsOperationRoutes tip:logout");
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
        
        // this.messageTypeArray = ["M","N","P"];
        // $scope.$on('CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED', function(event,arg){
        //     self.changeSelectedRow();
        //  });
        
    }

    openOperationFindFormModalForAssign(){
        this.opCodeFfFrom = "A";
        openOperationFindForm(this, {}, false);
    }

    openOperationFindFormModalForReassign(){
        this.opCodeFfFrom = "R";
        openOperationFindForm(this, {}, false);
    }

    openOperationFindFormModalForUnassign(){
        this.opCodeFfFrom = "U";
        openOperationFindForm(this, {}, false);
    }

    selectOperationFind(selectedRows){
        if(selectedRows && selectedRows.length > 0){
            switch(this.opCodeFfFrom){
                case "A":
                    this.domain.selectedListRow.dfltLabelOpCode = selectedRows[0].operationCode
                    break;
                case "R":
                    this.domain.selectedListRow.dfltReAsgnOpcde = selectedRows[0].operationCode
                    break;
                case "U":
                    this.domain.selectedListRow.dfltUnAsgnOpcde = selectedRows[0].operationCode
                    break;
            }
        }
    }

    // cleanup ( eventType, event ) {
    //    return this.cleanupHandlerEvent ( eventType, event ) ;
    // }
  
}

export default SnParamsOperationRoutesController;
