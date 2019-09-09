// LINT_TAG B1692C9B8B4CDE7F39D704634C9D917EB08D93208E3BB39046949B262B6C1B9D
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import ncDiscrepancyService from './ncDiscrepancy.svc';
import ncDiscrepancyComponent from './ncDiscrepancy.component';

let ncDiscrepancy = angular.module('ncDiscrepancy', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.nonconformance.ncdiscrepancy', {
                "url":      '/ncdiscrepancy',
                "template": '<ncdiscrepancy></ncdiscrepancy>',
                "params":   {
                    "ncData":             null,
                    "autoDisplayPopup75": false,
                    "reverse":            false
                },
            });
    })
    .directive('ncdiscrepancy', ncDiscrepancyComponent)
    .factory('ncDiscrepancyService', ncDiscrepancyService.factory);

export default ncDiscrepancy;
