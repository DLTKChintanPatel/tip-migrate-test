// LINT_TAG B75871582167196852FAA24A44DF968715BA8AE31D656319D5A4C832CAC3A9AE
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import actionListComponent from './actionList.component';
import actionListService from './actionList.svc';

let actionList = angular.module('actionList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.action.actionlist', {
                url: '/actionlist',
                template: '<actionlist></actionlist>'
            });
    })
.directive('actionlist', actionListComponent)
.factory('actionListService', actionListService.factory);

export default actionList;
