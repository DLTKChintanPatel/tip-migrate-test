// LINT_TAG D794DF9CBA917DC70E81DD33724423B34869EB55CBC1F1929CD7F747918FBCBB
'use strict';
import $log from 'hlog';
import SnParamsController from '../snParams.controller';
import { openOperationFindForm } from '../../../../common/operationFindForm/operationFindForm.controller';

class SnParamsOperationRoutesController extends SnParamsController {
    constructor(snParamsOperationRoutesService, dataService, $state, snparamsdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('snParamsOperationRoutes', dataService, snparamsdomain, snParamsOperationRoutesService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = snparamsdomain;
        this.snParamsOperationRoutesService = snParamsOperationRoutesService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;
        this.opCodeFfFrom = "";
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
        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("snParamsOperationRoutes tip:logout");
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

    openOperationFindFormModal(opCodeFfFrom) {
        this.opCodeFfFrom = opCodeFfFrom;
        let params = {
            "appliesTo": [ 'APPLIES_TO_ROUTING' ]
        };
        openOperationFindForm(this, params, false);
    }

    selectOperationFind(selectedRows) {
        if (selectedRows && selectedRows.length > 0) {
            switch (this.opCodeFfFrom) {
                case "A":
                    this.domain.selectedListRow.dfltLabelOpCode = selectedRows[0].operationCode;
                    break;
                case "R":
                    this.domain.selectedListRow.dfltReAsgnOpcde = selectedRows[0].operationCode;
                    break;
                case "U":
                    this.domain.selectedListRow.dfltUnAsgnOpcde = selectedRows[0].operationCode;
                    break;
                case "S":
                    this.domain.selectedListRow.dfltScrapOpCode = selectedRows[0].operationCode;
                    break;
                default:
                    break;
            }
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
                if (this.domain.selectedListRow) {
                    if (this.domain.dataChanged && (!super.getGoingToState().includes("snparams") || super.getGoingToState().includes("snparamsuiconfig"))) {
                        event.preventDefault();
                        this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                        angular.element( '#ipTypeParamsOpCodeWarningModal' ).modal( 'show' );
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

export default SnParamsOperationRoutesController;
