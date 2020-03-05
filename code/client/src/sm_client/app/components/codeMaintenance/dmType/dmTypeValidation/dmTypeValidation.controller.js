// LINT_TAG 922FC0334D39E3AA9F87540578321342BC703FC58BBAEE9C66679497B1607C9B
'use strict';
import $log from 'hlog';
import dmTypeController from '../dmType.controller';

class dmTypeValidationController extends dmTypeController {
    constructor(dmTypeValidationService, dataService, $state, dmtypedomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('dmTypeValidation', dataService, dmtypedomain, dmTypeValidationService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = dmtypedomain;
        this.dmTypeValidationService = dmTypeValidationService;
        this.validationTypes = [ 'O', 'L', 'V', 'N', 'D' ];
        this.partNumTypes = [ 'O', 'L', 'V' ];
        this.priorityRatingTypes = [ 'O', 'D',  ];
        this.codeTypes = [ 'O', 'L', 'V', 'N' ];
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
        });
    }

    // manageScreenAccess() {
    //     this.screenIsViewOnly= false;
    //     if(this.isDMTypeModuleViewOnly()){
    //         this.screenIsViewOnly = true;
    //     }
    // }

    manageScreenAccess() {
        this.screenIsViewOnly = false;
        if (this.isDMTypeModuleViewOnly()) {
            this.screenIsViewOnly = true;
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
                    angular.element( '#validationWarningMess' ).modal( 'show' );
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

    activateSprEdit(val) {
        this.domain.setEditedNcType('activateSpr', val);
    }
}

export default dmTypeValidationController;