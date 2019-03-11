// LINT_TAG FEBC9E55E2026A0BE2F7392FBE00C1A2FD65DEB4E84FFF99033EADA5C7E8C6AA
'use strict';
import $log from 'hlog';
import SnParamsController from '../snParams.controller';

class SnParamsCodeUsageController extends SnParamsController {
    constructor(snParamsCodeUsageService, dataService, $state, snparamsdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('snParamsCodeUsage', dataService, snparamsdomain, snParamsCodeUsageService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = snparamsdomain;
        this.snParamsCodeUsageService = snParamsCodeUsageService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("snParamsCodeUsage tip:logout");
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

    cleanup ( eventType, event ) {
       return this.cleanupHandlerEvent ( eventType, event ) ;
    }
  
}

export default SnParamsCodeUsageController;
