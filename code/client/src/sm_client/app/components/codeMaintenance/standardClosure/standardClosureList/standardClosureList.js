// LINT_TAG 98A190F78037300EC91CAC75C9267952E52296A2A819EF735D7A1F2DF0B727CA
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import standardClosureListComponent from './standardClosureList.component';
import standardClosureListService from './standardClosureList.svc';

let standardClosureList = angular.module('standardClosureList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.standardclosure.standardclosurelist', {
                url: '/standardclosurelist',
                template: '<standardclosurelist></standardclosurelist>'
            });
    })
.directive('standardclosurelist', standardClosureListComponent)
.factory('standardClosureListService', standardClosureListService.factory);

export default standardClosureList;