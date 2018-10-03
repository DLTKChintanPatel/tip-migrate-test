// LINT_TAG D6B4C574E5646ABD7B257A3E547A1F8E7CB97B40C1B3A3B039DAD34BC4B4F568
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