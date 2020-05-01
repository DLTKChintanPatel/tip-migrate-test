// LINT_TAG 210E8A7EA1456F1C3CED9655A69655564BE7648D74A7B135B4A96AE1046F08F
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../components.controller';
import GridController from '../grid/grid.controller';
import { getGridInstance, gridDoubleClick, initGridStateStoring  } from '../grid/grid.controller';
import * as dx from 'DevExpress/dist/js/dx.all';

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