// LINT_TAG 897B02B750208561888091D4BF645FFD94E6F8C824D0244B4A2FEA218C6F2664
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