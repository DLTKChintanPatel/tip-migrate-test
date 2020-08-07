// LINT_TAG 3DD8C2683B01D7A1F745C3C60EC311E449C9B5F1A70B0CD735AA507C88A802A4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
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
                "params": {
                    "reverse": false,
                    "currentNumber": null,
                    "validationMessage": null
                },
            });
    })
    .directive('ncclosure', ncClosureComponent)
    .factory('ncClosureService', ncClosureService.factory);

export default ncClosure;
