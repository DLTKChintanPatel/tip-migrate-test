// LINT_TAG 1C5BD022E1EFA94D12BF5AEB8622CA017AA0902DF8D90F7544E5DF77174C3648
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import assetRepairListComponent from './assetRepairList.component';
import assetRepairListService from './assetRepairList.svc';

let assetRepairList = angular.module('assetRepairList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.assetrepair.assetrepairlist', {
                "url":      '/assetrepairlist',
                "template": '<assetrepairlist></assetrepairlist>'
            });
    })
    .directive('assetrepairlist', assetRepairListComponent)
    .factory('assetRepairListService', assetRepairListService.factory);

export default assetRepairList;
