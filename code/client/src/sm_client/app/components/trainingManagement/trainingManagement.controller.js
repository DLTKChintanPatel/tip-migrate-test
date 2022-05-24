// LINT_TAG 798715A66FD2CE5B25D82916CA4DFD6A3CD3A35FC84D58DCE47FD3A5EB47F3E2
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../components.controller';
import GridController from '../grid/grid.controller';
import { getGridInstance, gridDoubleClick, initGridStateStoring  } from '../grid/grid.controller';
import * as dx from 'devextreme/dist/js/dx.all';

class TrainingManagementController extends ComponentController {
    constructor ( name, dataService, trainingmanagementdomain, trainingmanagementservice, $state, $stateParams, $q, $scope, $compile, $timeout ) {
        super( name, dataService, $state, $q, $scope, trainingmanagementdomain );
        this.domain = trainingmanagementdomain;
        this.trainingmanagementservice = trainingmanagementservice;
        this.dataService = dataService;
        this.$scope = $scope;
        this.$compile = $compile;
        this.Scope = $scope.vm;
        this.timeout = $timeout;
        this.name = name;
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();
        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        super.activate();

        let self = this;
        $scope.$on( 'UPDATE_LANG', function () {
            self.vari = self.dataService.returnLanguage();
        } );
    }
}

export default TrainingManagementController;