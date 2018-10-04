// LINT_TAG 45EC177A3AB9AB6C674DEC43D624C82BEE97BF0C7222117F75DF5239ED26B208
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