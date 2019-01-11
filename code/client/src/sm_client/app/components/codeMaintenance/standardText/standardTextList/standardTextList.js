// LINT_TAG 9BF473FEAD7CFDD8F8B1F3AE592AD0DD90B69C7E1BCAD715D98BD984F4FD8F9F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import standardTextListComponent from './standardTextList.component';
import standardTextListService from './standardTextList.svc';

let standardTextList = angular.module('standardTextList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.standardtext.standardtextlist', {
                url: '/standardtextlist',
                template: '<standardtextlist></standardtextlist>'
            });
    })
.directive('standardtextlist', standardTextListComponent)
.factory('standardTextListService', standardTextListService.factory);

export default standardTextList;