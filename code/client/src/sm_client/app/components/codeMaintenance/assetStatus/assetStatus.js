// LINT_TAG 49AB7A7AD7ADF1C0E0B8595C9015120114E198AAAC2A528D56A600840B549592
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import assetStatusComponent from './assetStatus.component';
import 'angular-sanitize';
import assetStatusService from './assetStatus.svc';
import assetStatusQuery from './assetStatusQuery/assetStatusQuery';
import assetStatusList from './assetStatusList/assetStatusList';
import assetStatusFormView from './assetStatusFormView/assetStatusFormView';
import assetStatusDomain from './assetStatus.domain';
import 'angular-ui-sortable';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';

let assetStatus = angular.module('assetstatus', [
    'ui.router',
    'ui.bootstrap',
    assetStatusQuery.name,
    assetStatusList.name,
    assetStatusFormView.name,
    messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.codemaintenance.assetstatus', {
                "abstract": false,
                "url":      '/assetstatus',
                "params":   {
                    "accessType": null,
                },
                "template": '<assetstatus></assetstatus>'
            });
    })
    .directive('assetstatus', assetStatusComponent)
    .factory('assetstatusdomain', assetStatusDomain.factory)
    .factory('assetstatusservice', assetStatusService.factory);
export default assetStatus;