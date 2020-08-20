// LINT_TAG 403A50EC041A34D7120C69B05B29E0B1D2B4119EFEAB6F501B98E9FC48996FD9
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import assetRepairComponent from './assetRepair.component';
import 'angular-sanitize';
import assetRepairService from './assetRepair.svc';
import assetRepairQuery from './assetRepairQuery/assetRepairQuery';
import assetRepairList from './assetRepairList/assetRepairList';
import assetRepairFormView from './assetRepairFormView/assetRepairFormView';
import assetRepairDomain from './assetRepair.domain';
import 'angular-ui-sortable';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';

let assetRepair = angular.module('app.assetrepair', [
    'ui.router',
    'ui.bootstrap',
    assetRepairQuery.name,
    assetRepairList.name,
    assetRepairFormView.name,
    messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.assetrepair', {
                "abstract": false,
                "url":      '/assetrepair',
                "params":   {
                    "accessType": null,
                },
                "template": '<assetrepair></assetrepair>'
            });
    })
    .directive('assetrepair', assetRepairComponent)
    .factory('assetrepairdomain', assetRepairDomain.factory)
    .factory('assetrepairservice', assetRepairService.factory);
export default assetRepair;