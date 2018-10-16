// LINT_TAG 28B9494D1FF4C177D1698CF543F0BCB45F2C8E210874455419348580C90137D4
'use strict';
import $log from 'hlog';
import BusinessUnitSetupController from '../businessUnitSetup.controller';
import GridController from '../../../grid/grid.controller';
import {
    gridGetSelectedRowKeys,
    getGridInstance,
    gridDoubleClick,
    getQueryConfig,
    getToolBarConfig,
    initGridStateStoring
} from '../../../grid/grid.controller';

import TreeListController from '../../../treeList/treeList.controller';

class BusinessUnitActivationController extends BusinessUnitSetupController {
    constructor(dataService, businessUnitSetupDomain, businessUnitActivationService, $state, $stateParams, $q, $scope, $timeout) {
        super('businessUnitActivation', dataService, businessUnitSetupDomain, businessUnitActivationService, $state, $stateParams, $q, $scope, $timeout);
        super.activate();
        this.dataService = dataService;
        this.$scope = $scope;
        this.domain = businessUnitSetupDomain;
        this.businessUnitActivationService = businessUnitActivationService;
        // this.loadData();
        let self = this;
        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.loadInit();
        } );

        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.loadInit();
        } );

        this.loadInit();
        
    }

    
    loadInit(){
        this.agencyCodeList = [
            {"id":"D"},
            {"id":"LB"}, 
            {"id":"LD"},
            {"id":"LH"}, 
            {"id":"0"}, 
            {"id":"1"}, 
            {"id":"2"}, 
            {"id":"3"}, 
            {"id":"4"}, 
            {"id":"5"}, 
            {"id":"6"}, 
            {"id":"7"}, 
            {"id":"8"}, 
            {"id":"9"}
        ];
    }

}

export default BusinessUnitActivationController;
