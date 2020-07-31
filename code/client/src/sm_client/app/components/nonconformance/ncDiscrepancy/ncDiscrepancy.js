// LINT_TAG B9DB62F69BCE2F5B046291AB8DDA2983C73CF12DC2AA9231D5D12D0C31813295
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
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
                    "reverse":            false,
                    "currentNumber":      null,
                    "stateToReturn":      null
                },
            });
    })
    .directive('ncdiscrepancy', ncDiscrepancyComponent)
    .factory('ncDiscrepancyService', ncDiscrepancyService.factory);

export default ncDiscrepancy;
