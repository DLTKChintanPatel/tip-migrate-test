// LINT_TAG C5CD4594A5CC2323F68FA970E61CAA24D07FD8E73F0893EC4D38566C32678D87
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import assetLimitationListComponent from './assetLimitationList.component';
import assetLimitationListService from './assetLimitationList.svc';

let assetLimitationList = angular.module('assetLimitationList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.assetlimitation.assetlimitationlist', {
                url: '/assetlimitationlist',
                template: '<assetlimitationlist></assetlimitationlist>'
            });
    })
.directive('assetlimitationlist', assetLimitationListComponent)
.factory('assetLimitationListService', assetLimitationListService.factory);

export default assetLimitationList;
