// LINT_TAG A69ACAB9CBA901B24761713A8B8D88FC96E581F936765E582195EF1507CE1BEE
'use strict';
import $log from 'hlog';
import SnParamsController from '../snParams.controller';

class SnParamsValidationController extends SnParamsController {
    constructor(snParamsValidationService, dataService, $state, snparamsdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('snParamsValidation', dataService, snparamsdomain, snParamsValidationService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = snparamsdomain;
        this.snParamsValidationService = snParamsValidationService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("snParamsValidation tip:logout");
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

        this.validationTypeArray = [ "O", "L", "V", "N" ];
        this.nmpOptions = [ {
            "id":   'N',
            "name": this.vari[0].NMP_NO_MESSAGE
        }, {
            "id":   'M',
            "name": this.vari[0].NMP_MESSAGE
        }, {
            "id":   'P',
            "name": this.vari[0].NMP_PREVENT
        } ];
        this.SerialPartNumberOptions = [ {
            "id":   'S',
            "name": "Unique Serial Number"
        }, {
            "id":   'P',
            "name": "Unique Serial/Part Number Combination"
        } ];
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (this.domain.selectedListRow) {
                    if (this.domain.dataChanged && (!super.getGoingToState().includes("snparams") || super.getGoingToState().includes("snparamsuiconfig"))) {
                        event.preventDefault();
                        this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                        angular.element( '#snParamsValidationWarningModal' ).modal( 'show' );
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

export default SnParamsValidationController;
