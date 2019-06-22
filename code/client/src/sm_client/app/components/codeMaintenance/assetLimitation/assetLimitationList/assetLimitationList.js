// LINT_TAG DFD3E82A0601C2A19BA76E16C4224101BBE362D11EDA2B5376FD1E99A1361D7A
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
