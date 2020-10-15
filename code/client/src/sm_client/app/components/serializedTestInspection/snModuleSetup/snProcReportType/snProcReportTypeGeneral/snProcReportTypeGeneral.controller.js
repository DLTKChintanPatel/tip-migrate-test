// LINT_TAG 317149532E18A781C3C89FF9CEC6E388C9EF32DC8CD533D9DD3796E43ECEB492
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
        this.dataService = dataService;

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

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (this.domain.selectedListRow) {
                    if (this.domain.dataChanged && ( super.getGoingToState().includes("snprocreporttypelist") || !super.getGoingToState().includes("snprocreporttype")) ) {
                        event.preventDefault();
                        this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                        angular.element( '#snProcReportTypeGeneralWarningModal' ).modal( 'show' );
                    } else if (this.domain.dataChanged && !this.domain.selectedListRow.snRptTypeOrder) {
                        event.preventDefault();
                        this.warningMessage = this.vari[0].PLEASE_ENTER_A_DISAPLAY_ORDER;
                        angular.element( '#snProcReportTypeGeneralWarningModal' ).modal( 'show' );
                    }
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default SnProcReportTypeGeneralController;
