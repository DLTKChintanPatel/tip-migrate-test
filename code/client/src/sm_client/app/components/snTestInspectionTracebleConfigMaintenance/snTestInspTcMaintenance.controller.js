// LINT_TAG 81A833E6DD98BA30E1DCE237F2DC3FC698BED7EEBF7FE3BF2335C47459E7A849
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
import GridController from '../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../grid/grid.controller';
// import { openReassignModal } from '../common/reassigneeFindForm/reassigneeFindForm.controller';

class SnTestInspTcMaintenanceController extends ComponentController {
    constructor ( name, dataService, sntestinsptcmaintenancedomain, sntestinsptcmaintenanceservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope, sntestinsptcmaintenancedomain );
        this.domain = sntestinsptcmaintenancedomain;
        this.Scope = $scope.vm;
        this.dataService = dataService;
        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.sntestinsptcmaintenanceservice = sntestinsptcmaintenanceservice;
        this.vari = this.dataService.returnLanguage();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        let self = this;
        $scope.$on( 'UPDATE_LANG', function () {
            self.vari = self.dataService.returnLanguage();
        } );
    }
}

export default SnTestInspTcMaintenanceController;
