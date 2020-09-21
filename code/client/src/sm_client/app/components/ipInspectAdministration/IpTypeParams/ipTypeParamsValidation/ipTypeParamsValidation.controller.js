// LINT_TAG 6E035A53D8E19767D95F006A996166C2E72FB9D5C18E2DB41DB3917322C58F88
'use strict';
import $log from 'hlog';
import IpTypeParamsController from '../ipTypeParams.controller';

class IpTypeParamsValidationController extends IpTypeParamsController {
    constructor(ipTypeParamsValidationService, dataService, $state, iptypeparamsdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('ipTypeParamsValidation', dataService, iptypeparamsdomain, ipTypeParamsValidationService, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = iptypeparamsdomain;
        this.ipTypeParamsValidationService = ipTypeParamsValidationService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;
        this.setDefaultExtRecord();
        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("ipTypeParamsValidation tip:logout");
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

    setDefaultExtRecord() {
        if (!this.domain.selectedListRow.ipTypeExt) {
            this.domain.selectedListRow.ipTypeExt = {
                'invokeTraceabilityControlIp': 'P'
            };
        }
    }
}

export default IpTypeParamsValidationController;
