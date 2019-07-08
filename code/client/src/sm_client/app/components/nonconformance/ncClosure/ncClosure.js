// LINT_TAG 80FB2D2729D509F8CE15CF89932B10549E09FA2DBF58F2AC7353E3A01EF7973F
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
                "template": '<ncclosure></ncclosure>'
            });
    })
    .directive('ncclosure', ncClosureComponent)
    .factory('ncClosureService', ncClosureService.factory);

export default ncClosure;