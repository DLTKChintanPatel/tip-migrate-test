// LINT_TAG B2F73550FDDC4DCF13E6EB8828DA3676FC9223FD29B6E4BBD681768EB4A1B85D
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
