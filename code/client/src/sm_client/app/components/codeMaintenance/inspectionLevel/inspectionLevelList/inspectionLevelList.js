// LINT_TAG 36821DACCA967472980B7A75CA6BF009FC12F098604A993EF6B41696F62AD3CC
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import inspectionLevelListComponent from './inspectionLevelList.component';
import inspectionLevelListService from './inspectionLevelList.svc';

let inspectionLevelList = angular.module('inspectionLevelList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.inspectionlevel.inspectionlevellist', {
                url: '/inspectionlevellist',
                template: '<inspectionlevellist></inspectionlevellist>'
            });
    })
.directive('inspectionlevellist', inspectionLevelListComponent)
.factory('inspectionLevelListService', inspectionLevelListService.factory);

export default inspectionLevelList;