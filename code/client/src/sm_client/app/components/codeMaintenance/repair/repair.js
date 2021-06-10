// LINT_TAG 21C688BF946B176E1748BCA31E07400184C0AE99E2F7EC77B562AB3CBAF4EED2
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import repairComponent from './repair.component';
import 'angular-sanitize';
import repairService from './repair.svc';
import repairQuery from './repairQuery/repairQuery';
import repairList from './repairList/repairList';
import repairFormView from './repairFormView/repairFormView';
import repairDomain from './repair.domain';
import 'angular-ui-sortable';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';

let repair = angular.module('repair', [
    'ui.router',
    'ui.bootstrap',
    repairQuery.name,
    repairList.name,
    repairFormView.name,
    messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.codemaintenance.repair', {
                "abstract": false,
                "url":      '/repair',
                "params":   {
                    "accessType": null,
                },
                "template": '<repair></repair>'
            });
    })
    .directive('repair', repairComponent)
    .factory('repairdomain', repairDomain.factory)
    .factory('repairservice', repairService.factory);
export default repair;