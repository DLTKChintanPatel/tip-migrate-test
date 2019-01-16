// LINT_TAG 1468D22505F4EC5E3113FE534E8DD57F5CB38B213BEEE915D6D531C569433EA6
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import sourceCodeListComponent from './sourceCodeList.component';
import sourceCodeListService from './sourceCodeList.svc';

let sourceCodeList = angular.module('sourceCodeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.sourcecode.sourcecodelist', {
                url: '/sourcecodelist',
                template: '<sourcecodelist></sourcecodelist>'
            });
    })
.directive('sourcecodelist', sourceCodeListComponent)
.factory('sourceCodeListService', sourceCodeListService.factory);

export default sourceCodeList;