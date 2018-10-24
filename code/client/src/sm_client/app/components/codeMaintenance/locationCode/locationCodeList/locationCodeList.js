// LINT_TAG 3FD5EB0022156C93AB25F656F806795D8EA1CEA20B9A91F2E5358CD7372973AC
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
