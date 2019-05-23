// LINT_TAG 17701128002A9485C30F94397D6A882758FBEE5EF43884C75A1AD394F78C08C2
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
                "template": '<riinspectionlevellist></riinspectionlevellist>'
            });
    })
    .directive('riinspectionlevellist', inspectionLevelListComponent)
    .factory('riinspectionLevelListService', inspectionLevelListService.factory);

export default inspectionLevelList;
