// LINT_TAG 1993FC9E38DBD990D5835D8F3DC60A829A4A223424E8E1B141C54EC5F530F670
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import failureModeQueryComponent from './failureModeQuery.component';
import failureModeQueryService from './failureModeQuery.svc';

let failureModeQuery = angular.module('failureModeQuery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.failuremode.failuremodequery', {
                "url":      '/failuremodequery',
                "template": '<failuremodequery></failuremodequery>'
            });
    })
    .directive('failuremodequery', failureModeQueryComponent)
    .factory('failureModeQueryService', failureModeQueryService.factory);

export default failureModeQuery;