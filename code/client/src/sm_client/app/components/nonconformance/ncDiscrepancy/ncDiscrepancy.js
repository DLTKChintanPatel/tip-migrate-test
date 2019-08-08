// LINT_TAG 13B5D625378F882F100EF3880E516AC8ACAC1DD9D640B1CD9B66FB5CEE97D6C9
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
                    "ncData": null,
                    "autoDisplayPopup75" : false
                },
            });
    })
    .directive('ncdiscrepancy', ncDiscrepancyComponent)
    .factory('ncDiscrepancyService', ncDiscrepancyService.factory);

export default ncDiscrepancy;