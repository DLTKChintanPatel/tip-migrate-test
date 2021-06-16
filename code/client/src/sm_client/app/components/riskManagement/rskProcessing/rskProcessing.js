// LINT_TAG 4C2B4B95D15FE06CDF28B14FA9EFA9017468A64CC38B2C95F4A6FEA06F30A8F2
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../grid/grid';
import rskProcessingService from './rskProcessing.svc';
import rskProcessingComponent from './rskProcessing.component';

let rskProcessing = angular.module('rskProcessing', [
    'ui.router', 'dx', 'ngSanitize', 'app.common',
    Grid.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riskmanagement.rskprocessing', {
                "url":      '/rskprocessing',
                "template": '<rskprocessing></rskprocessing>'
            });
    })
    .directive('rskprocessing', rskProcessingComponent)
    .factory('rskProcessingService', rskProcessingService.factory);

export default rskProcessing;