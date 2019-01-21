// LINT_TAG F61BF48CDF17496E53347E9FE6119F5A8E8D7DBDE2905E0931CC2DF23C008954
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