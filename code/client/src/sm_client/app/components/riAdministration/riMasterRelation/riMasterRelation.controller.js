// LINT_TAG BE6ACC908AB053EB83A20BBA22B7F0D2075341477E0683E876BBCEC96CB339A2
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
// import GridController from '../../grid/grid.controller';
// import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../grid/grid.controller';

// import { openOperationFindForm } from '../../common/operationFindForm/operationFindForm.controller';
// import { openProcessCodeFindForm } from '../../common/processCodeFindForm/processCodeFindForm.controller';
// import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
// import { openCustomerFindForm } from '../../common/customerFindForm/customerFindForm.controller';

class RiMasterRelationController extends ComponentController {
    constructor ( name, dataService, rimasterrelationdomain, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope );
        this.domain = rimasterrelationdomain;
        this.Scope = $scope.vm;
        this.critCodeScope = $scope;
        this.$state = $state;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }
        let self = this;

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
            // self.specCritWizListGridConfig = self.getSpecCritWizListGridConfig( );
        } );
        

    }

}

export default RiMasterRelationController;
