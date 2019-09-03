// LINT_TAG 28C92AD2AAFD2620A49C4E8E9D8F963237E9EF43B131D36A09650BBEBDF306A9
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