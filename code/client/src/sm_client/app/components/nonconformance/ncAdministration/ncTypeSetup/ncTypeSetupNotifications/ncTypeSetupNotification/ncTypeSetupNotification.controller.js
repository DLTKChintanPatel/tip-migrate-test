// LINT_TAG 1CBAE062DCCA4EEF95EFA82CE06E7497D6A4364F627B25AD52AC3CFD73800E32
'use strict';
import $log from 'hlog';
import ncTypeSetupController from '../../ncTypeSetup.controller';
import { openNotificationTemplateFindForm } from '../../../../../common/notificationTemplateFindForm/notificationTemplateFindForm.controller';

class ncTypeSetupNotificationController extends ncTypeSetupController {
    constructor(ncTypeSetupNotificationService, dataService, $state, nctypesetupdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('ncTypeSetupNotification', dataService, nctypesetupdomain, ncTypeSetupNotificationService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = nctypesetupdomain;
        this.timeout = $timeout;
        this.ncTypeSetupNotificationService = ncTypeSetupNotificationService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.manageScreenAccess();
        let self = this;

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
        } );

        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
        } );

        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
        } );
    }

    manageScreenAccess() {
        this.screenIsViewOnly = false;
        if (this.isNcTypeModuleViewOnly()) {
            this.screenIsViewOnly = true;
        }
    }

    openNotificationTemplateFindForm() {
        openNotificationTemplateFindForm(this, 'NC');
    }

    notificationTemplateGridClickOK(template) {
        if (template) {
            this.domain.ncType.notiTempltReassigned = template.description;
            this.dataModified();
        }
    }

    validateNotificationTemplate() {
        if (!this.domain.ncType.notiTempltReassigned) {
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
                    if (this.domain.ncType.notiTempltReassigned == item.description) {
                        return;
                    }
                }
                this.messageDialogBoxService.show(this.getVariMessage('INVALID_NOTIFICATION_TEMPLATE'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.timeout(() => {
                        $('#notificationTemplate').focus();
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
                    angular.element( '#commentWarningMess' ).modal( 'show' );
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

export default ncTypeSetupNotificationController;