// LINT_TAG B297C48AD2D266EFE79DD3379E55DDDE27BE77685FFC97A5A05A2CE1036A2027
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import assetRepairFormViewComponent from './assetRepairFormView.component';
import assetRepairFormViewService from './assetRepairFormView.svc';

let assetRepairFormView = angular.module('assetRepairFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.assetrepair.assetrepairformview', {
                url: '/assetrepairformview',
                template: '<assetrepairformview></assetrepairformview>'
            });
    })
.directive('assetrepairformview', assetRepairFormViewComponent)
.factory('assetRepairFormViewService', assetRepairFormViewService.factory);

export default assetRepairFormView;
