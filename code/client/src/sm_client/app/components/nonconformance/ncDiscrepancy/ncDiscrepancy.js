// LINT_TAG DB3803CCF12676D8BB1A25976610410C16C51BF6626B35A8C839CB59DAD42E37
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