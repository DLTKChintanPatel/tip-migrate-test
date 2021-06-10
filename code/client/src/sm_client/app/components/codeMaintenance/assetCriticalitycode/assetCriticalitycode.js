// LINT_TAG 13D478F36220FD3702A25E51D6E84FF3930A23348163B72F6C83E445350E21D2
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import assetCriticalitycodeComponent from './assetCriticalitycode.component';
import 'angular-sanitize';
import assetCriticalitycodeService from './assetCriticalitycode.svc';
import assetCriticalitycodeQuery from './assetCriticalitycodeQuery/assetCriticalitycodeQuery';
import assetCriticalitycodeList from './assetCriticalitycodeList/assetCriticalitycodeList';
import assetCriticalitycodeFormView from './assetCriticalitycodeFormView/assetCriticalitycodeFormView';
import assetCriticalitycodeDomain from './assetCriticalitycode.domain';
import 'angular-ui-sortable';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';

let assetCriticalitycode = angular.module('assetcriticalitycode', [
    'ui.router',
    'ui.bootstrap',
    assetCriticalitycodeQuery.name,
    assetCriticalitycodeList.name,
    assetCriticalitycodeFormView.name,
    messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.codemaintenance.assetcriticalitycode', {
                "abstract": false,
                "url":      '/assetcriticalitycode',
                "params":   {
                    "accessType": null,
                },
                "template": '<assetcriticalitycode></assetcriticalitycode>'
            });
    })
    .directive('assetcriticalitycode', assetCriticalitycodeComponent)
    .factory('assetcriticalitycodedomain', assetCriticalitycodeDomain.factory)
    .factory('assetcriticalitycodeservice', assetCriticalitycodeService.factory);
export default assetCriticalitycode;