// LINT_TAG 21B363D29A4D8EC380AF85C2FCDEF59190A84EF9A8A8895277516B9B3518653F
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
        this.trnOptions = [ {
            "id":   'T',
            "name": "Traceable BOM"
        }, {
            "id":   'R',
            "name": "Reciever/ Work Order"
        }, {
            "id":   'N',
            "name": "Neither"
        } ];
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
            "appliesTo": [ "APPLIES_TO_SN", "APPLIES_TO_TC" ]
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

export default SnParamsTraceableConfigController;
