// LINT_TAG E0C02A0B9FB5AD1EFAF768576786FC3F096B018BD79EFFE02D4F02ECF20FB7EB
'use strict';
import $log from 'hlog';
import IpTypeParamsController from '../ipTypeParams.controller';

class IpTypeParamsIntegrationController extends IpTypeParamsController {
    constructor(ipTypeParamsIntegrationService, dataService, $state, iptypeparamsdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('ipTypeParamsIntegration', dataService, iptypeparamsdomain, ipTypeParamsIntegrationService, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = iptypeparamsdomain;
        this.ipTypeParamsIntegrationService = ipTypeParamsIntegrationService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;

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

        // $scope.$on('CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED', function(event,arg){
        //     self.changeSelectedRow();
        //  });
    }

    cleanup ( eventType, event ) {
        return this.cleanupHandlerEvent ( eventType, event ) ;
    }
}

export default IpTypeParamsIntegrationController;
