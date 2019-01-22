// LINT_TAG EFF325A757DBEA195FDABDFE954EC9A61BF510876B193681C355FB05E7E58873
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