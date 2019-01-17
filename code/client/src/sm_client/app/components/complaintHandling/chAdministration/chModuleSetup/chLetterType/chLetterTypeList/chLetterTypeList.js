// LINT_TAG B428EEBFDACEA9DA2E8E4CF89CE8E7818E023E80FEA0A64A924E2990E97A681B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import chLetterTypeListComponent from './chLetterTypeList.component';
import chLetterTypeListService from './chLetterTypeList.svc';

let chLetterTypeList = angular.module('chLetterTypeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chlettertype.chlettertypelist', {
                url: '/chlettertypelist',
                template: '<chlettertypelist></chlettertypelist>'
            });
    })
.directive('chlettertypelist', chLetterTypeListComponent)
.factory('chLetterTypeListService', chLetterTypeListService.factory);

export default chLetterTypeList;