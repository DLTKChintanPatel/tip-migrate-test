// LINT_TAG C042489799BCAA6A5288178A1A9A5CB1451FD8150BE76A767FB9D6C8172EC8ED
'use strict';
import $log from 'hlog';
import SnProcReportTypeController from '../snProcReportType.controller';

class SnProcReportTypeGeneralController extends SnProcReportTypeController {
    constructor(snProcReportTypeGeneralService, dataService, $state, snprocreporttypedomain, $stateParams, $q, $scope, $location, $timeout) {
        super('snProcReportTypeGeneral', dataService, snprocreporttypedomain, snProcReportTypeGeneralService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = snprocreporttypedomain;
        this.snProcReportTypeGeneralService = snProcReportTypeGeneralService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("snProcReportTypeGeneral tip:logout");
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

    }

    // cleanup ( eventType, event ) {
    //    return this.cleanupHandlerEvent ( eventType, event ) ;
    // }
  
}

export default SnProcReportTypeGeneralController;
