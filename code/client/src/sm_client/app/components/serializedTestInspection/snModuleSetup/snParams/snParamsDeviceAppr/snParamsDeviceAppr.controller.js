// LINT_TAG EBB59CDB6A505A64FACD20C4E59599490C02955AE4728275A31515BDCE7BA8B5
'use strict';
import $log from 'hlog';
import SnParamsController from '../snParams.controller';

class SnParamsDeviceApprController extends SnParamsController {
    constructor(snParamsDeviceApprService, dataService, $state, snparamsdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('snParamsDeviceAppr', dataService, snparamsdomain, snParamsDeviceApprService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = snparamsdomain;
        this.snParamsDeviceApprService = snParamsDeviceApprService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("snParamsDeviceAppr tip:logout");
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

    // cleanup ( eventType, event ) {
    //    return this.cleanupHandlerEvent ( eventType, event ) ;
    // }
  
}

export default SnParamsDeviceApprController;
