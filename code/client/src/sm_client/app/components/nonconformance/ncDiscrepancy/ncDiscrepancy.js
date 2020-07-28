// LINT_TAG DCEEF66D0EEAED3D2633F0C117E678D53E429CFB23E4864C1D1E89DCE1D1BB32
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
