// LINT_TAG F9EB37C836AC07BC5E9D2CEF671E475D18F1C66895AD3C02EBB51BEFAE07B8E9
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import ncDispositionService from './ncDisposition.svc';
import ncDispositionComponent from './ncDisposition.component';

let ncDisposition = angular.module('ncdisposition', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.nonconformance.ncdisposition', {
                "url":      '/ncdisposition',
                "template": '<ncdisposition></ncdisposition>',
                "params":   {
                    "reverse":       false,
                    "currentNumber": null,
                    "ncsn":          null,
                },
            });
    })
    .directive('ncdisposition', ncDispositionComponent)
    .factory('ncDispositionService', ncDispositionService.factory);

export default ncDisposition;
