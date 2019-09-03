// LINT_TAG B2C2070232B9303CCF5432B434E0EB7D4C2E2DBF77296F3D3F037F4A9E4A6080
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import ncClosureService from './ncClosure.svc';
import ncClosureComponent from './ncClosure.component';

let ncClosure = angular.module('ncclosure', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.nonconformance.ncclosure', {
                "url":      '/ncclosure',
                "template": '<ncclosure></ncclosure>',
                "params":   {
                    "reverse": false
                },
            });
    })
    .directive('ncclosure', ncClosureComponent)
    .factory('ncClosureService', ncClosureService.factory);

export default ncClosure;