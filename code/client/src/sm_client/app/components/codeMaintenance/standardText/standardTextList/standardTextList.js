// LINT_TAG 14062A7ADD79280DAB612F3A3A922F4FA8208B553EC98A159A7F1CACAA1CF1B4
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