// LINT_TAG 762847D886B46198752DE04162830BD66B6409D6C4E80E5103335C4A6C6E86C9
'use strict';
import $log from 'hlog';
import GtTypeController from '../gtType.controller';

class GtTypeIntegrationController extends GtTypeController {
    // constructor(dataService, $state, gttypedomain, $stateParams, $q, $scope, $location, $timeout) {
    //     super("gtTypeIntegration", dataService, $state, gttypedomain, $stateParams, $q, $scope, $timeout);
    // 	let self = this;
    //     this.scope = $scope;
    //     this.location = $location;
    //     this.$state = $state;
    //     this.domain = gttypedomain;
    //     this.parentScope = $scope.$parent.$parent;
    //this.gtTypeService = gtTypeService;
    constructor(gtTypeIntegrationModuleService, dataService, $state, gttypedomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('gtTypeIntegrationModule', dataService, gttypedomain, gtTypeIntegrationModuleService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = gttypedomain;
        this.gtTypeIntegrationModuleService = gtTypeIntegrationModuleService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.nmpOptions = [ 'N', 'M', 'P' ];
        this.statusOptions = [ 'NEW', 'SPR', 'WCA', 'WPD', 'WD', 'WA', 'WCL' ];
        //this.manageScreenAccess();

        let self = this;
        // if (this.domain.currentSelectedRecord){
        //     this.record = angular.copy(this.domain.currentSelectedRecord);
        //     this.record.usingNcTrace=this.domain.currentSelectedRecord.usingNcTrace;//="T"?true:false;
        //     this.record.reqNcClsCalComplete=this.domain.currentSelectedRecord.reqNcClsCalComplete;//0="T"?true:false;
        //     this.record.reqNcCalComplete=this.domain.currentSelectedRecord.reqNcCalComplete;//="T"?true:false;
        // }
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
        // this.screenIsViewOnly= false;
        // if(this.isNcTypeModuleViewOnly()){
        //     this.screenIsViewOnly = true;
        // }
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
                    angular.element( '#typeIntegrationWarningMess' ).modal( 'show' );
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

export default GtTypeIntegrationController;

