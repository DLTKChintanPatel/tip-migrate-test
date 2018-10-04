// LINT_TAG 7DB4F91084B725F98C824BA1B8A90AC35F07E6879DCCFC8B4F851D66AF512A9D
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