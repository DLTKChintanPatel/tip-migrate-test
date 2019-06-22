// LINT_TAG B70C13A7917F5AB354B7919AD537D49330F2AEBAF7E94598996816DA88622A98
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import repairOrderListComponent from './repairOrderList.component';
import repairOrderListService from './repairOrderList.svc';

let repairOrderList = angular.module('repairOrderList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.repairorder.repairorderlist', {
                url: '/repairorderlist',
                template: '<repairorderlist></repairorderlist>'
            });
    })
.directive('repairorderlist', repairOrderListComponent)
.factory('repairOrderListService', repairOrderListService.factory);

export default repairOrderList;