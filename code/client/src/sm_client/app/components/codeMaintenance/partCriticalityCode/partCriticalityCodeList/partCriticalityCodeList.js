// LINT_TAG 44C6E0BC9E3219CE4D0BD46DA7E7B673C033496362DF4F20FAA20003E6E9F26F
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
            .state('app.codemaintenance.partcriticalitycode.partcriticalitycodelist', {
                url: '/partcriticalitycodelist',
                template: '<partcriticalitycodelist></partcriticalitycodelist>'
            });
    })
.directive('partcriticalitycodelist', partCriticalityCodeListComponent)
.factory('partCriticalityCodeListService', partCriticalityCodeListService.factory);

export default partCriticalityCodeList;
