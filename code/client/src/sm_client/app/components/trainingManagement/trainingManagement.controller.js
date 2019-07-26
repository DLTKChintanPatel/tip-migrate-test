// LINT_TAG 7540F8FB19063C2FF10336301F72CC142A0D6F7E3F5FB8E0ADBC16B19FC02956
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../components.controller';
import GridController from '../grid/grid.controller';
import { getGridInstance, gridDoubleClick, initGridStateStoring  } from '../grid/grid.controller';
import * as dx from 'DevExpress';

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

        let self = this;
        $scope.$on( 'UPDATE_LANG', function () {
            self.vari = self.dataService.returnLanguage();
        } );
    }
}

export default TrainingManagementController;