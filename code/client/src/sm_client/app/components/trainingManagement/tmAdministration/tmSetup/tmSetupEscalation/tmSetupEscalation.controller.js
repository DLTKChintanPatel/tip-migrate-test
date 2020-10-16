// LINT_TAG 25CD78671C465581D5CA84AAE9BA133FBFE7757DBE9F1A68320125F935245AAE
'use strict';
import $log from 'hlog';
import TmSetupController from '../tmSetup.controller';
import GridController from './../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick } from './../../../../grid/grid.controller';
import { openPersonnelIdFindForm } from '../../../../common/personnelIdFindForm/personnelIdFindForm.controller';

class TmSetupEscalationController extends TmSetupController {
    constructor(tmSetupEscalationService, dataService, $state, tmsetupdomain, $stateParams, $q, $scope, $location, $timeout, tmsetupservice) {
        super(tmSetupEscalationService, dataService, $state, tmsetupdomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.timeout = $timeout;
        this.fromState = $stateParams.fromState;
        this.tmSetupEscalationService = tmSetupEscalationService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.tmSetupService = tmsetupservice;
        this.domain = tmsetupdomain;
        this.findFormLoaded = {};

        let self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("tmSetupEscalationController tip:logout");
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

    openPersonnelIdFindFormModal() {
        this.findFormLoaded.tippersonnelidfindform = true;
        setTimeout(() => {
            angular.element("#personnelIdQuery").modal("show");
            openPersonnelIdFindForm(this, false);
        }, 0);
    }

    personnelIdFindFormGridClickOK(selectedRow) {
        if (selectedRow) {
            this.domain.currentSelectedRecord.trainingCoordinatorId = selectedRow.personnelId;
            this.dataChanged();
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
                        angular.element( '#tmParamsEscalationWarningModal' ).modal( 'show' );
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

export default TmSetupEscalationController;
