// LINT_TAG D342F5385F315F65BAA358F23F645B6F786BEFCC5894A3C56A5C23F681654E61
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