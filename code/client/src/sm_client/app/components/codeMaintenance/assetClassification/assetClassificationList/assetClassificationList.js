// LINT_TAG A7B42AEC85CC6DC23479CCEBD3593B67D564B9666550834DA948279C08D50992
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import assetClassificationListComponent from './assetClassificationList.component';
import assetClassificationListService from './assetClassificationList.svc';

let assetClassificationList = angular.module('assetClassificationList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.assetclassification.assetclassificationlist', {
                url: '/assetclassificationlist',
                template: '<assetclassificationlist></assetclassificationlist>'
            });
    })
.directive('assetclassificationlist', assetClassificationListComponent)
.factory('assetClassificationListService', assetClassificationListService.factory);

export default assetClassificationList;
