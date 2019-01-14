// LINT_TAG 407C29FF1C1C2797936BCE2E30753E07C1E4DA52EE6BA607053A2D5BB9BFC36D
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