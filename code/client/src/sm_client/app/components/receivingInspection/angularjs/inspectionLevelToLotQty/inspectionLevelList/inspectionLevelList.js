// LINT_TAG 3396B3340595A448387D594784040D955BE8B3DAAE9181F771E61A76A5E22BFE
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
