// LINT_TAG EC6847F4842A6D60C8619D480EE2E25EBB8CDB0BFC56FA717E70B06511A1163A
'use strict';
import $log from 'hlog';
import gtTypeController from '../gtType.controller';
import { openNotificationTemplateFindForm } from '../../../common/notificationTemplateFindForm/notificationTemplateFindForm.controller';

class gtTypeEscalationController extends gtTypeController {
    constructor(gtTypeEscalationService, dataService, $state, gttypedomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('gtTypeEscalation', dataService, gttypedomain, gtTypeEscalationService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = gttypedomain;
        this.gtTypeEscalationService = gtTypeEscalationService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.manageScreenAccess();

        let self = this;
        if (this.domain.currentSelectedRecord) {
            this.record = angular.copy(this.domain.currentSelectedRecord);
        }
        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.manageScreenAccess();
        } );

        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.manageScreenAccess();
        } );

        $scope.$on( 'SAVE_DATA_GT_TYPE', function ( event, arg ) {
            self.manageScreenAccess();
        } );
    }

    manageScreenAccess() {
        this.screenIsViewOnly = false;
        if (this.isGTTypeModuleViewOnly()) {
            this.screenIsViewOnly = true;
        }
    }

    openNotificationTemplateFindForm(dataField) {
        this.templateFindFormDataField = dataField;
        openNotificationTemplateFindForm(this, 'GT');
    }

    notificationTemplateGridClickOK(template) {
        if (template) {
            this.domain.gtType.gtTypeExt[this.templateFindFormDataField] = template.description;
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

export default gtTypeEscalationController;