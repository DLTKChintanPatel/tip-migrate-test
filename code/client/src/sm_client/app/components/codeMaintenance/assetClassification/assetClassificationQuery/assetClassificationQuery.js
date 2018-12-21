// LINT_TAG 3BCD9FDD768FB997262B3CB5472DC096E005BF0FBC5C735E9141ABC76C72DBB
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import assetClassificationQueryComponent from './assetClassificationQuery.component';
import assetClassificationQueryService from './assetClassificationQuery.svc';

let assetClassificationQuery = angular.module('assetClassificationQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.assetclassification.assetclassificationquery', {
                url: '/assetclassificationquery',
                template: '<assetclassificationquery></assetclassificationquery>'
            });
    })
.directive('assetclassificationquery', assetClassificationQueryComponent)
.factory('assetclassificationqueryService', assetClassificationQueryService.factory);

export default assetClassificationQuery;
