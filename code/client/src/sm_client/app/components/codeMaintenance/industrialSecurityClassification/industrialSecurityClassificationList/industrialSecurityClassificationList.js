// LINT_TAG DFD3E82A0601C2A19BA76E16C4224101BBE362D11EDA2B5376FD1E99A1361D7A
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
