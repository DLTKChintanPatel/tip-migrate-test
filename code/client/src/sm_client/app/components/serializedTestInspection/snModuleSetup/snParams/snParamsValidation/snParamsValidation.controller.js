// LINT_TAG A34F2C83E88F90D9DD0148B44FD5EF478473447515EB2B9FD303532FE258EBC0
'use strict';
import $log from 'hlog';
import SnParamsController from '../snParams.controller';

class SnParamsValidationController extends SnParamsController {
    constructor(snParamsValidationService, dataService, $state, snparamsdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('snParamsValidation', dataService, snparamsdomain, snParamsValidationService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = snparamsdomain;
        this.snParamsValidationService = snParamsValidationService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("snParamsValidation tip:logout");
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
        this.validationTypeArray = ["O","L","V","N"]

    }

    // cleanup ( eventType, event ) {
    //    return this.cleanupHandlerEvent ( eventType, event ) ;
    // }
  
}

export default SnParamsValidationController;
