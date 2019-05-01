// LINT_TAG E878AEE24AE55D76B20A2101A9ECAF2AFE843A44B5222E2394340D25E1B5717A
'use strict';
import $log from 'hlog';
import gtTypeController from '../gtType.controller';

class gtTypeCalibrationController extends gtTypeController {
    constructor(gtTypeCalibrationService, dataService, $state, gttypedomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService){
        super('gtTypeCalibration', dataService, gttypedomain, gtTypeCalibrationService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = gttypedomain;
        this.gtTypeCalibrationService = gtTypeCalibrationService;
        //this.validationTypes = ['O','L','V', 'N', 'D'];
        this.validationTypes = ['T','C','D'];
        this.nmpOptions = ['N','M','P'];
        //this.cdbOptions = ['C','D','B'];
        this.cdbOptions = ['I','T','B'];
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.manageScreenAccess();
        
        let self = this;
        if (this.domain.currentSelectedRecord){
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

        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            self.manageScreenAccess();
        } );
    }

    manageScreenAccess(){
        this.screenIsViewOnly= false;
        if(this.isGTTypeModuleViewOnly()){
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
                    angular.element( '#calibrationWarningMess' ).modal( 'show' );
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

export default gtTypeCalibrationController;