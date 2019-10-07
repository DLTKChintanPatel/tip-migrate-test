// LINT_TAG 9B4649E66E83AE85E158E3811E8592F7CB5DEDF8DC60A3D9468A28FD88FFD210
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
                    "currentNumber": null
                },
            });
    })
    .directive('ncdisposition', ncDispositionComponent)
    .factory('ncDispositionService', ncDispositionService.factory);

export default ncDisposition;
