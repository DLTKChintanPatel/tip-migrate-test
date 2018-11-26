// LINT_TAG A403A698462064B0D3B8FEF13740838E89FF13BE3CA32B8E5A2D8FEB452F2E69
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import assetClassificationComponent from './assetClassification.component';
import 'angular-sanitize';
import assetClassificationService from './assetClassification.svc';
import assetClassificationQuery from './assetClassificationQuery/assetClassificationQuery';
import assetClassificationList from './assetClassificationList/assetClassificationList';
import assetClassificationFormView from './assetClassificationFormView/assetClassificationFormView';
import assetClassificationDomain from './assetClassification.domain';
import 'angular-ui-sortable';

let assetClassification = angular.module('assetclassification', [
    'ui.router',
    'ui.bootstrap',
    assetClassificationQuery.name,
    assetClassificationList.name,
    assetClassificationFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.codemaintenance.assetclassification', {
                abstract: false,
                url: '/assetclassification',
                params: {
                    accessType: null,
                },
                template: '<assetclassification></assetclassification>'
            });
    })
.directive('assetclassification', assetClassificationComponent)
.factory('assetclassificationdomain', assetClassificationDomain.factory)
.factory('assetclassificationservice', assetClassificationService.factory);
export default assetClassification;