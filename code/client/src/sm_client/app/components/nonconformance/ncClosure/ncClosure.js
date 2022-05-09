// LINT_TAG 1D1373992F7A02CCED30477B758662F6E7904E7F601E7FF90918BF3ECDDF3082
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
                    "reverse":           false,
                    "currentNumber":     null,
                    "validationMessage": null
                },
            });
    })
    .directive('ncclosure', ncClosureComponent)
    .factory('ncClosureService', ncClosureService.factory);

export default ncClosure;
