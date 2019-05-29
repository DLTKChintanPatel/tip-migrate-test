// LINT_TAG EE2C4E9AD067AD6439582DE9E4267C61EE1BB13E4BF9166D9C26ED42E08CE030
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
