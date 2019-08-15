// LINT_TAG 33C31B07726C17A86458AF628C0946363CFDE27FE64F4A921238BAEEDA459C7C
'use strict';
import $log from 'hlog';
import dmTypeController from '../dmType.controller';
import { openNotificationTemplateFindForm } from "../../../common/notificationTemplateFindForm/notificationTemplateFindForm.controller";

class dmTypeEscalationController extends dmTypeController {
    constructor(dmTypeEscalationService, dataService, $state, dmtypedomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('dmTypeEscalation', dataService, dmtypedomain, dmTypeEscalationService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = dmtypedomain;
        this.dmTypeEscalationService = dmTypeEscalationService;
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

    // manageScreenAccess(){
    //     this.screenIsViewOnly= false;
    //     if(this.isDMTypeModuleViewOnly()){
    //         this.screenIsViewOnly = true;
    //     }
    // }

    manageScreenAccess() {
        this.screenIsViewOnly = this.domain.screenIsViewOnly;
        this.gridCanEdit = !this.isScreenReadOnlyGrid;
        if (this.userData.businessUnit != this.domain.dmType.businessUnit) {
            this.screenIsViewOnly = true;
            this.gridCanEdit = !this.screenIsViewOnly;
        }
    }

    openNotificationTemplateFindForm(dataField) {
        this.templateFindFormDataField = dataField;
        openNotificationTemplateFindForm(this, 'DM');
    }

    notificationTemplateGridClickOK(template) {
        if (template) {
            this.domain.dmType.dmTypeExt[this.templateFindFormDataField] = template.description;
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
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default dmTypeEscalationController;
