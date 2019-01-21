// LINT_TAG 25C20A0C98535947C6B26337CBB3FD9056EFFF2B30024169A56A8C1379BFBDBF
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