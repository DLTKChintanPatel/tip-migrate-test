// LINT_TAG CE4EB55839EBE1C6A04C65C6B647C345F7EA7FB289C196ADACF4CC05346FD742
'use strict';
import $log from 'hlog';
import dmTypeController from '../dmType.controller';

class dmTypeVoidRevReassignController extends dmTypeController {
    constructor(dmTypeVoidRevReassignService, dataService, $state, dmtypedomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('dmTypeVoidRevReassign', dataService, dmtypedomain, dmTypeVoidRevReassignService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        // super.activate();
        this.dataService = dataService;
        this.dmTypeVoidRevReassignService = dmTypeVoidRevReassignService;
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
        if (this.isDMTypeModuleViewOnly()) {
            this.screenIsViewOnly = true;
        }
    }

    reassignPromptModified() {
        if (this.domain.dmType.promptForCommentsReassign == 'F') {
            this.domain.dmType.forceReassignComment = 'F';
        }
        this.dataModified();
    }

    reversePromptModified() {
        if (this.domain.dmType.promptForCommentsReverse == 'F') {
            this.domain.dmType.forceReverseComment = 'F';
        }
        this.dataModified();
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
                    angular.element( '#voidWarningMess' ).modal( 'show' );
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

export default dmTypeVoidRevReassignController;