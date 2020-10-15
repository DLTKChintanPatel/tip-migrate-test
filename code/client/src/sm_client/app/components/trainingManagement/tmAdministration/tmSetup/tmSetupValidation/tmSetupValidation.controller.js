// LINT_TAG 841E5DCD7BF20B14B6C156514C126AC17CECF801A3944D00FB366E3316F1F788
'use strict';
import $log from 'hlog';
import TmSetupController from '../tmSetup.controller';
import GridController from './../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick } from './../../../../grid/grid.controller';

class TmSetupValidationController extends TmSetupController {
    constructor(tmSetupValidationService, dataService, $state, tmsetupdomain, $stateParams, $q, $scope, $location, $timeout, tmsetupservice) {
        super(tmSetupValidationService, dataService, $state, tmsetupdomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.timeout = $timeout;
        this.fromState = $stateParams.fromState;
        this.tmSetupValidationService = tmSetupValidationService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.tmSetupService = tmsetupservice;
        this.domain = tmsetupdomain;

        this.validationTypes = [ 'O', 'L', 'V', 'N', 'D' ];
        this.testInfoTypes = [ 'N', 'M', 'P' ];

        let self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("tmSetupValidationController tip:logout");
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

        if ( !this.vari ) {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
            } );
        }
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (this.domain.currentSelectedRecord) {
                    if (this.domain.dataChanged && (!super.getGoingToState().includes("tmsetup") || super.getGoingToState().includes("tmsetuplist"))) {
                        event.preventDefault();
                        this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                        angular.element( '#tmParamsValidationWarningModal' ).modal( 'show' );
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

export default TmSetupValidationController;
