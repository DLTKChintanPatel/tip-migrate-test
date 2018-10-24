// LINT_TAG E2B1EB93032FFB39663311D9236CA2F7BCD20DACA1A7B8D1BBA6E57256367444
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
