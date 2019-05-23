// LINT_TAG 66595D6AE2C91B42FCB2B4A3972D275AEB90ADCFDB4B508B3819667FF6E1F22E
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
