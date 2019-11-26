// LINT_TAG 58FB6CC9AFF03DE73D7EA0E696BED17CA454906F8EA17D311BD5E5569E00F48C
'use strict';
import $log from 'hlog';
import SnParamsController from '../snParams.controller';
import { openOperationFindForm } from '../../../../common/operationFindForm/operationFindForm.controller';
import { openNotificationTemplateFindForm } from '../../../../common/notificationTemplateFindForm/notificationTemplateFindForm.controller';

class SnParamsTraceableConfigController extends SnParamsController {
    constructor(snParamsTraceableConfigService, dataService, $state, snparamsdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('snParamsTraceableConfig', dataService, snparamsdomain, snParamsTraceableConfigService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = snparamsdomain;
        this.snParamsTraceableConfigService = snParamsTraceableConfigService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;
        this.domain.selectedListRow.notifyTemplate = 'Default SN Notification Template';
        this.domain.selectedListRow.enableLowerTraceConfEmail = 'F';
        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("snParamsTraceableConfig tip:logout");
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

    openOperationFindFormModal () {
        let params = {
            "appliesTo": [ "APPLIES_TO_SN" ]
        };
        openOperationFindForm(this, params, false);
    }

    selectOperationFind (selectedRows) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.selectedListRow.defaultOpcodeConfig = selectedRows[0].operationCode;
        }
    }

    openNotificationTemplateFind() {
        openNotificationTemplateFindForm(this, 'SN');
    }

    notificationTemplateGridClickOK(template) {
        if (template) {
            this.domain.selectedListRow.notifyTemplate = template.description;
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
                    if (this.domain.dataChanged && !super.getGoingToState().includes("snparams") ) {
                        event.preventDefault();
                        this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                        angular.element( '#snParamsTcWarningModal' ).modal( 'show' );
                    }
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default SnParamsTraceableConfigController;
