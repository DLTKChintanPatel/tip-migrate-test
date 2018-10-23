// LINT_TAG 9A52FFD10E83AE84D96CC634773BA2C77D4835D68B9E71FA02B8E5CD8FD3995C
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
