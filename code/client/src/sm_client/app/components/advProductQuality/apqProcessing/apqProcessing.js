// LINT_TAG E3BDCCFB640FC6C524C11DCB6D759639E75F827DB636A4AC6CECCFE8C14354C0
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../grid/grid';
import apqProcessingService from './apqProcessing.svc';
import apqProcessingComponent from './apqProcessing.component';

let apqProcessing = angular.module('apqProcessing', [
    'ui.router', 'dx', 'ngSanitize', 'app.common',
    Grid.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.advproductquality.apqprocessing', {
                "url":      '/apqprocessing',
                "template": '<apqprocessing></apqprocessing>'
            });
    })
    .directive('apqprocessing', apqProcessingComponent)
    .factory('apqProcessingService', apqProcessingService.factory);

export default apqProcessing;