'use strict';
import $log from 'hlog';
import ncTypeSetupController from '../../ncTypeSetup.controller';

class ncTypeSetupIntegrationTypeController extends ncTypeSetupController {
    constructor(ncTypeSetupIntegrationTypeService, dataService, $state, nctypesetupdomain, $stateParams, $q, $scope, $timeout){
        super('ncTypeSetupIntegrationType', dataService, nctypesetupdomain, ncTypeSetupIntegrationTypeService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = nctypesetupdomain;
        this.ncTypeSetupIntegrationTypeService = ncTypeSetupIntegrationTypeService;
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
}

export default ncTypeSetupIntegrationTypeController;