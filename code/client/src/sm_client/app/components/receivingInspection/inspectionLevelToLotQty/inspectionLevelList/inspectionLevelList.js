// LINT_TAG D7A0AEB444A771836768F08DF0368145B0447CDAF94DC9264652DFBDC8652ABE
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import inspectionLevelListComponent from './inspectionLevelList.component';
import inspectionLevelListService from './inspectionLevelList.svc';

let inspectionLevelList = angular.module('riinspectionLevelList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riinspectionleveltolotqty.inspectionlevellist', {
                "url":      '/riinspectionlevellist',
                "template": '<riinspectionlevellist></riinspectionlevellist>',
                "params":   {
                    "accessType": null
                }
            });
    })
    .directive('riinspectionlevellist', inspectionLevelListComponent)
    .factory('riinspectionLevelListService', inspectionLevelListService.factory);

export default inspectionLevelList;
