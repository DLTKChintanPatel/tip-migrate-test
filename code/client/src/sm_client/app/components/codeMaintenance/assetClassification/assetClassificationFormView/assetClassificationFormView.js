// LINT_TAG B297C48AD2D266EFE79DD3379E55DDDE27BE77685FFC97A5A05A2CE1036A2027
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import assetClassificationFormViewComponent from './assetClassificationFormView.component';
import assetClassificationFormViewService from './assetClassificationFormView.svc';

let assetClassificationFormView = angular.module('assetClassificationFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.assetclassification.assetclassificationformview', {
                url: '/assetclassificationformview',
                template: '<assetclassificationformview></assetclassificationformview>'
            });
    })
.directive('assetclassificationformview', assetClassificationFormViewComponent)
.factory('assetClassificationFormViewService', assetClassificationFormViewService.factory);

export default assetClassificationFormView;
