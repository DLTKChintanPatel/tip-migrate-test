// LINT_TAG FBC9C0FEE1006B43A12FFEA49375A0C5CAF7F074FD9A28CA2CD5974A006E2592
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import partCriticalityCodeListComponent from './partCriticalityCodeList.component';
import partCriticalityCodeListService from './partCriticalityCodeList.svc';

let partCriticalityCodeList = angular.module('partCriticalityCodeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.partcriticalitycode.partcriticalitycodelist', {
                url: '/partcriticalitycodelist',
                template: '<partcriticalitycodelist></partcriticalitycodelist>'
            });
    })
.directive('partcriticalitycodelist', partCriticalityCodeListComponent)
.factory('partCriticalityCodeListService', partCriticalityCodeListService.factory);

export default partCriticalityCodeList;