// LINT_TAG 97B15557ACB5F7764B7527815DD9934FB03EBB7F78634739069C30205C9250A6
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
