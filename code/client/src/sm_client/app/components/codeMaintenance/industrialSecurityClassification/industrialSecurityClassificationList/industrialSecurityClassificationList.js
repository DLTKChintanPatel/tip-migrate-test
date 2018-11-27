// LINT_TAG 8BFC40A0F4C8AA6728AD1043977D96385AE6A1F2B66A34912CB22F84B6038704
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import industrialSecurityClassificationListComponent from './industrialSecurityClassificationList.component';
import industrialSecurityClassificationListService from './industrialSecurityClassificationList.svc';

let industrialSecurityClassificationList = angular.module('industrialSecurityClassificationList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.industrialsecurityclassification.industrialsecurityclassificationlist', {
                url: '/industrialsecurityclassificationlist',
                template: '<industrialsecurityclassificationlist></industrialsecurityclassificationlist>'
            });
    })
.directive('industrialsecurityclassificationlist', industrialSecurityClassificationListComponent)
.factory('industrialSecurityClassificationListService', industrialSecurityClassificationListService.factory);

export default industrialSecurityClassificationList;
