// LINT_TAG 79BBAFF2B39D20A6A5BCE4F361507E9489C1153075F761594770B910AAD6964
'use strict';
import $log from 'hlog';
import IpTypeParamsController from '../ipTypeParams.controller';

class IpTypeParamsIntegrationController extends IpTypeParamsController {
    constructor(ipTypeParamsIntegrationService, dataService, $state, iptypeparamsdomain, $stateParams, $q, $scope, $location, $timeout, ) {
        super('ipTypeParamsIntegration', dataService, iptypeparamsdomain, ipTypeParamsIntegrationService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = iptypeparamsdomain;
        this.ipTypeParamsIntegrationService = ipTypeParamsIntegrationService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("ipTypeParamsIntegration tip:logout");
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
        
        this.messageTypeArray = ["M","N","P"];
        // $scope.$on('CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED', function(event,arg){
        //     self.changeSelectedRow();
        //  });

    }

    cleanup ( eventType, event ) {
       return this.cleanupHandlerEvent ( eventType, event ) ;
    }
  
}

export default IpTypeParamsIntegrationController;
