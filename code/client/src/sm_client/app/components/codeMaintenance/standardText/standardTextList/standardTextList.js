// LINT_TAG 1AA3B1551345798AA5AAECE3ADF69DFDD2A59D20EB3AAD58DC089C6B3B5CFA26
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