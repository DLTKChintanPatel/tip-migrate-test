// LINT_TAG E74446612E82195B8E8FB604D31D39F48D955F2D79883BCB6CA68C572E30B34
'use strict';
import $log from 'hlog';
import ncTypeSetupController from '../ncTypeSetup.controller';

class ncTypeSetupValidationController extends ncTypeSetupController {
    constructor(ncTypeSetupValidationService, dataService, $state, nctypesetupdomain, $stateParams, $q, $scope, $timeout){
        super('ncTypeSetupValidation', dataService, nctypesetupdomain, ncTypeSetupValidationService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = nctypesetupdomain;
        this.ncTypeSetupValidationService = ncTypeSetupValidationService;
        // this.validationTypes = ['O','L','V', 'N', 'D'];
        this.validationTypes = [ {
            "id":   'O',
            "name": this.vari[0].O_TO_TURN_VALIDATIONS_OFF
        }, {
            "id":   'L',
            "name": this.vari[0].L_TO_TURN_LOOKUPS_ON
        }, {
            "id":   'V',
            "name": this.vari[0].V_TO_TURN_VALIDATIONS_ON
        }, {
            "id":   'N',
            "name": this.vari[0].N_TO_TURN_VALIDATIONS_ON_THAT_ALLOW_NULL_VALUES
        }, {
            "id":   'D',
            "name": "D to (D)isable use of the field"
        } ];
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
        this.cdbOptions = [ {
            "id":   'C',
            "name": "Create" 
        }, {
            "id":   'D',
            "name": "Dispostion"
        }, {
            "id":   'B',
            "name": "Both"
        } ];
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

    manageScreenAccess(){
        this.screenIsViewOnly= false;
        if(this.isNcTypeModuleViewOnly()){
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
}

export default ncTypeSetupValidationController;