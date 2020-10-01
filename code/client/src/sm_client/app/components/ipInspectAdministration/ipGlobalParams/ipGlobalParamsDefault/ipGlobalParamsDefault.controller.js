// LINT_TAG 259E4DFD84FA5C9673B5DBA88BFA2E4BAEFA3DA01EE6A8C223914E71A660C959
'use strict';
import $log from 'hlog';
import IpGlobalParamsController from '../ipGlobalParams.controller';

class IpGlobalParamsDefaultController extends IpGlobalParamsController {
    constructor(ipGlobalParamsDefaultService, dataService, $state, ipglobalparamsdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('ipGlobalParamsDefault', dataService, ipglobalparamsdomain, ipGlobalParamsDefaultService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = ipglobalparamsdomain;
        this.ipGlobalParamsDefaultService = ipGlobalParamsDefaultService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;
        this.parentScope = $scope.$parent.$parent.vm;

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("ipGlobalParamsDefault tip:logout");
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

        // $scope.$on('RECORD_CHANGED_OR_SAVED_OR_CANCELED', function(event, arg) {
        //     self.getAqlSampleListByPlanCode();
        // });
    }

    methodChanged () {
        this.getAqlSampleListByPlanCode();
        this.dataChanged();
    }

    cleanup ( eventType, event ) {
        return this.cleanupHandlerEvent ( eventType, event ) ;
    }
}

export default IpGlobalParamsDefaultController;
