// LINT_TAG 42CB315D22A641F742874A8F2B38E099B86D5750F59FDD5D3FA2985B7E848690
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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