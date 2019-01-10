// LINT_TAG 1798A2F773A3332EBF5EEB401440D4DAA128E895B89A94476642B20F81A917EF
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