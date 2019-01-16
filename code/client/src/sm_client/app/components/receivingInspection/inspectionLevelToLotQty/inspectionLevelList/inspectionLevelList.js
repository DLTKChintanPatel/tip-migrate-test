// LINT_TAG 10973DA1871AA3B8E7419A912A1E835D71BF0E3B186BDCDF5C07C052B77CAFF4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import inspectionLevelListComponent from './inspectionLevelList.component';
import inspectionLevelListService from './inspectionLevelList.svc';

let inspectionLevelList = angular.module('inspectionLevelList', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.inspectionleveltolotqty.inspectionlevellist', {
                url: '/inspectionlevellist',
                template: '<inspectionlevellist></inspectionlevellist>'
            });
    })
    .directive('inspectionlevellist', inspectionLevelListComponent)
    .factory('inspectionLevelListService', inspectionLevelListService.factory);

export default inspectionLevelList;