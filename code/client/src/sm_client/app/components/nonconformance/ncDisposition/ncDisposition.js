// LINT_TAG 6129FC2E27FCFBC9106F64CBC1F1B214A61F1920A4E00DA1EC34F9FDD846279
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
                "template": '<ncdisposition></ncdisposition>'
            });
    })
    .directive('ncdisposition', ncDispositionComponent)
    .factory('ncDispositionService', ncDispositionService.factory);

export default ncDisposition;