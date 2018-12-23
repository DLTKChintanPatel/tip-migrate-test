// LINT_TAG E99079E7E31C5E53A9C353C250EB8271F2A8CA0953AD22BF3A3964D41BFE2098
'use strict';
import $log from 'hlog';
import DmTypeController from '../dmType.controller';

class DmTypeIntegrationController extends DmTypeController {
	// constructor(dataService, $state, dmtypedomain, $stateParams, $q, $scope, $location, $timeout) {
    //     super("dmTypeIntegration", dataService, $state, dmtypedomain, $stateParams, $q, $scope, $timeout);
	// 	let self = this;
    //     this.scope = $scope;
    //     this.location = $location;
    //     this.$state = $state;
    //     this.domain = dmtypedomain;
    //     this.parentScope = $scope.$parent.$parent;
		//this.dmTypeService = dmTypeService;
    constructor(dmTypeIntegrationModuleService, dataService, $state, dmtypedomain, $stateParams, $q, $scope, $timeout){
        super('dmTypeIntegrationModule', dataService, dmtypedomain, dmTypeIntegrationModuleService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = dmtypedomain;
        this.dmTypeIntegrationModuleService = dmTypeIntegrationModuleService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.nmpOptions = ['N','M','P'];
        this.statusOptions = ['NEW','SPR','WCA','WPD','WD','WA','WCL'];
        //this.manageScreenAccess();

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
    //     if(this.isNcTypeModuleViewOnly()){
    //         this.screenIsViewOnly = true;
    //     }
    // }

    useSerialFromSnEdit(val){
        this.domain.setEditedNcType('useSerialFromSn', val);
        if(val == 'F'){
            this.domain.setNcTypeAndEditedType('forceSerialUse', 'F');
        }
    }
    allowConfigUpdateRrEdit(val){
        this.domain.setEditedNcType('allowConfigUpdateRr', this.domain.ncType.allowConfigUpdateRR);
        if(val == 'F'){
            this.domain.setNcTypeAndEditedType('allowConfigUpdateNew', 'F');
            this.domain.setNcTypeAndEditedType('allowConfigUpdateWd', 'F');
            this.domain.setNcTypeAndEditedType('allowConfigUpdateWcl','F');
            this.domain.setNcTypeAndEditedType('allowConfigUpdateWo','F');
        }
    }

    usingCaTraceEdit(val){
        this.domain.setEditedNcType('usingCaTrace', val);
        if(val == 'F'){
            this.domain.setNcTypeAndEditedType('pventClsWOpnCa', 'F');
            this.domain.setNcTypeAndEditedType('enablePartCostEvaluation','F');
            this.enablePartCostEvaluationFalseExtend();
        }
    }

    enablePartCostEvaluationEdit(val){
        this.domain.setEditedNcType('enablePartCostEvaluation', val);
        if(val == 'F'){
            this.enablePartCostEvaluationFalseExtend();
        }
    }

    enablePartCostEvaluationFalseExtend(){        
        this.domain.setNcTypeAndEditedType('useTypeToCaTypeRel', 'F');
        this.domain.setNcTypeAndEditedType('partCost', null);
        this.domain.setNcTypeAndEditedType('pieceCostUsed', 'TP');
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
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default DmTypeIntegrationController;

