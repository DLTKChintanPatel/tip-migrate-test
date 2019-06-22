// LINT_TAG DFD3E82A0601C2A19BA76E16C4224101BBE362D11EDA2B5376FD1E99A1361D7A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import intervalTypeListComponent from './intervalTypeList.component';
import intervalTypeListService from './intervalTypeList.svc';

let intervalTypeList = angular.module('intervalTypeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.intervaltype.intervaltypelist', {
                url: '/intervaltypelist',
                template: '<intervaltypelist></intervaltypelist>'
            });
    })
.directive('intervaltypelist', intervalTypeListComponent)
.factory('intervalTypeListService', intervalTypeListService.factory);

export default intervalTypeList;
