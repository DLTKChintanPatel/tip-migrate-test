// LINT_TAG 6940A928853317F4E8E39DA96EADA9752936543193C36DE033BBBCEFFA57E4B6
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import failureModeComponent from './failureMode.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import failureModeService from './failureMode.svc';
import failureModeQuery from './failureModeQuery/failureModeQuery';
import failureModeList from './failureModeList/failureModeList';
import failureModeFormView from './failureModeFormView/failureModeFormView';
import failureModeDomain from './failureMode.domain';

import 'angular-ui-sortable';

let failureMode = angular.module('failuremode', [
    'ui.router',
    'ui.bootstrap',
    failureModeQuery.name,
    failureModeList.name,
    failureModeFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.failuremode', {
                "abstract": false,
                "url":      '/failuremode',
                "params":   {
                    "accessType": null,
                },
                "template": '<failuremode></failuremode>'
            });
    })
    .directive('failuremode', failureModeComponent)
    .factory('failuremodedomain', failureModeDomain.factory)
    .factory('failuremodeservice', failureModeService.factory);
export default failureMode;