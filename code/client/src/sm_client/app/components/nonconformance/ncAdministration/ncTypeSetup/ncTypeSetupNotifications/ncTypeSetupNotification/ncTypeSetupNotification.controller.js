// LINT_TAG 46C682B078211465F82073DDC045D66271A24D4E807D8F4F783CC9A3F1EEDD7A
'use strict';
import $log from 'hlog';
import ncTypeSetupController from '../../ncTypeSetup.controller';
import { openNotificationTemplateFindForm } from '../../../../../common/notificationTemplateFindForm/notificationTemplateFindForm.controller';

class ncTypeSetupNotificationController extends ncTypeSetupController {
    constructor(ncTypeSetupNotificationService, dataService, $state, nctypesetupdomain, $stateParams, $q, $scope, $timeout) {
        super('ncTypeSetupNotification', dataService, nctypesetupdomain, ncTypeSetupNotificationService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = nctypesetupdomain;
        this.ncTypeSetupNotificationService = ncTypeSetupNotificationService;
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
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default ncTypeSetupNotificationController;