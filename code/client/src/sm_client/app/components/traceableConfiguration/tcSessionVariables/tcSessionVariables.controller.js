// LINT_TAG BC6D77D81142C7CD9C696D489AE77D81EBCDB33003D6B850D9456382C2F6463D
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, gridClearFilter, getToolBarConfig, initGridStateStoring, gridGetSelectedRowsDataAll } from '../../grid/grid.controller';
import { openOperationFindForm } from '../../common/operationFindForm/operationFindForm.controller';

class TcSessionVariablesController extends ComponentController {
    constructor ( dataService, $state, traceableconfigurationdomain, $stateParams, $q, $scope, $location, $timeout ) {
        super( "tcSessionVariables", dataService, $state, $q, $scope );
        this.scope = $scope;
        this.location = $location;
        this.$timeout = $timeout;
        this.fromState = $stateParams.fromState;
        this.tcdomain = traceableconfigurationdomain;
        this.dataService = dataService;
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();
        var self = this;
        this.localStorage = null;
        this.screenViewOnly = false;
        this.validateUnAuthorizedAccess('SNfrmSnSessionVars5');
        if ($stateParams && $stateParams.accessType) {
            if ($stateParams.accessType == "E") {
                this.screenViewOnly = false;
            } else {
                this.screenViewOnly = true;
            }
        }

        this.loadDataFromLocalStorage();

        $scope.$on('UPDATE_LANG', function ( ) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on( 'tip:logout', () => {
            $log.info( "tcSessionVariables tip:logout" );
            self.removeOrAddListeners( false );
            var doLogout = self.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self.logout( true );
            } else {
                self.springlogout();
            }
        } );
    }

    loadDataFromLocalStorage() {
        this.sessionVarObj = {};
        try {
            this.localStorage = window.localStorage;
            this.sessionVarObj.tcEnableSessionVar = this.localStorage.getItem('tcEnableSessionVar') || 'F' ;
            this.sessionVarObj.tcConfirmSessionVarUse = this.localStorage.getItem('tcConfirmSessionVarUse') || 'F';
            this.sessionVarObj.dfltOpCodeForTc = this.localStorage.getItem('dfltOpCodeForTc') || "";
        } catch (e) {
            this.warningMessage = this.vari[0].ACCESS_DENIED_BY_BROWSER_TO_LOAD_SESSION_DATA;
            angular.element("#warningMessageTcSessionVariables").modal("show");
            this.sessionVarObj.tcEnableSessionVar = 'F' ;
            this.sessionVarObj.tcConfirmSessionVarUse = 'F';
            this.sessionVarObj.dfltOpCodeForTc = "";
            this.screenViewOnly = true;
        }
    }

    updateSessionVars() {
        try {
            this.localStorage.setItem('tcEnableSessionVar', (this.sessionVarObj.tcEnableSessionVar && this.sessionVarObj.tcEnableSessionVar == 'T') ? "T" : "F" );
            this.localStorage.setItem('tcConfirmSessionVarUse', (this.sessionVarObj.tcConfirmSessionVarUse && this.sessionVarObj.tcConfirmSessionVarUse == 'T') ? "T" : "F" );
            this.localStorage.setItem('dfltOpCodeForTc', this.sessionVarObj.dfltOpCodeForTc || "");
            this.warningMessage = this.vari[0].SESSION_VARIABLES_SUCCESSFULLY_UPDATED;
            angular.element("#warningMessageTcSessionVariables").modal("show");
        } catch (e) {
            if (e.code == 22) {
                this.warningMessage = this.vari[0].UPDATING_SESSION_VARIABLES_FAILED_DUE_TO_INSUFFICIENT_BROWSER_MEMORY;
            } else {
                this.warningMessage = this.vari[0].UPDATING_SESSION_VARIABLES_FAILED;
            }
            angular.element("#warningMessageTcSessionVariables").modal("show");
        }
    }

    isScreenViewOnly() {
        return this.screenViewOnly;
    }

    openOperationFindFormModal() {
        let params = {
            "appliesTo": [ "APPLIES_TO_SN", "APPLIES_TO_TC" ]
        };
        openOperationFindForm(this, params, false);
    }

    selectOperationFind(selectedRows) {
        if (selectedRows && selectedRows[0]) {
            this.sessionVarObj.dfltOpCodeForTc = selectedRows[0].operationCode;
        }
    }
}

export default TcSessionVariablesController;
