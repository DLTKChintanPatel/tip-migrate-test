// LINT_TAG D8097899F365143B6BAB7ACFBD5446B867CD3B3F1B8879725AA54B1B7B189011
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