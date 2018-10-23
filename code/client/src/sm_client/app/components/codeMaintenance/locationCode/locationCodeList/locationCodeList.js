// LINT_TAG 68222E2466E038AF80645C0E7AA2B78CD82183C5C4C125D52664608CCBEAFBFC
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import locationCodeListComponent from './locationCodeList.component';
import locationCodeListService from './locationCodeList.svc';

let locationCodeList = angular.module('locationCodeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.locationcode.locationcodelist', {
                url: '/locationcodelist',
                template: '<locationcodelist></locationcodelist>'
            });
    })
.directive('locationcodelist', locationCodeListComponent)
.factory('locationCodeListService', locationCodeListService.factory);

export default locationCodeList;
