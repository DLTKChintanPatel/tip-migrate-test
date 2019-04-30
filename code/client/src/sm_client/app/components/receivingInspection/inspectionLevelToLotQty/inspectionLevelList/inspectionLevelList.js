// LINT_TAG 5190959A433B6E609C96413FEAE62C5861ACD3C0DF4B0EF12A4D8AEB0CE364D8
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
            .state('app.inspectionleveltolotqty.inspectionlevellist', {
                url: '/inspectionlevellist',
                template: '<riinspectionlevellist></riinspectionlevellist>'
            });
    })
    .directive('riinspectionlevellist', inspectionLevelListComponent)
    .factory('riinspectionLevelListService', inspectionLevelListService.factory);

export default inspectionLevelList;
