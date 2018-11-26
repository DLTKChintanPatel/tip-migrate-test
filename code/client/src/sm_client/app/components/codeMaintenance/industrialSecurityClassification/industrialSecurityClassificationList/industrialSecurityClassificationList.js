// LINT_TAG 26062AFF25B9B0B54BAE8D90461AEB2C283F98ED3C2FE1820BD858B3EBACCE34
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
