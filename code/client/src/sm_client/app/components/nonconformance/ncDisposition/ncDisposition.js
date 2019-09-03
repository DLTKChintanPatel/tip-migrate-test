// LINT_TAG DBB062ACC4439AC8A4F850258A65B31EA07294E2069B8662A5223553D9A34C88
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
                    "reverse": false
                },
            });
    })
    .directive('ncdisposition', ncDispositionComponent)
    .factory('ncDispositionService', ncDispositionService.factory);

export default ncDisposition;
