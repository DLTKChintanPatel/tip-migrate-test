// LINT_TAG A42843AE83D9DA1C839C70B9C0C1DE31E85E5B6CD82D63C29CA755EF9B791F35
'use strict';
import $log from 'hlog';
import ncTypeSetupController from '../ncTypeSetup.controller';
import { openNotificationTemplateFindForm } from '../../../../common/notificationTemplateFindForm/notificationTemplateFindForm.controller';
class ncTypeSetupEscalationController extends ncTypeSetupController {
    constructor(ncTypeSetupEscalationService, dataService, $state, nctypesetupdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('ncTypeSetupEscalation', dataService, nctypesetupdomain, ncTypeSetupEscalationService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.timeout = $timeout;
        this.domain = nctypesetupdomain;
        this.ncTypeSetupEscalationService = ncTypeSetupEscalationService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.manageScreenAccess();

        let self = this;

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.manageScreenAccess();
        } );

        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.manageScreenAccess();
        } );

        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            self.manageScreenAccess();
        } );
    }

    manageScreenAccess() {
        this.screenIsViewOnly = false;
        if (this.isNcTypeModuleViewOnly()) {
            this.screenIsViewOnly = true;
        }
    }

    openNotificationTemplateFindForm(dataField) {
        this.templateFindFormDataField = dataField;
        openNotificationTemplateFindForm(this, 'NC');
    }

    notificationTemplateGridClickOK(template) {
        if (template) {
            this.domain.ncType[this.templateFindFormDataField] = template.description;
            this.dataModified();
        }
    }

    validateNotificationTemplate(dataField) {
        if (!this.domain.ncType[dataField]) {
            return;
        }
        let params = {
            "moduleType":   'NC',
            "businessUnit": this.userData.businessUnit
        };
        return this.dataService.getNotificationTemplates(params).then(result => result.data).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let templateList = data.notificationTemplateList ? data.notificationTemplateList : [];
                for (let item of templateList) {
                    if (this.domain.ncType[dataField] == item.description) {
                        return;
                    }
                }
                this.messageDialogBoxService.show(this.getVariMessage('INVALID_NOTIFICATION_TEMPLATE'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.timeout(() => {
                        $(`#${dataField}`).focus();
                    }, 0);
                });
            }
        });
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if ( this.domain.saveDataDisable == false && this.checkGoingIsTotallyNewState()) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#escWarningMess' ).modal( 'show' );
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

export default ncTypeSetupEscalationController;