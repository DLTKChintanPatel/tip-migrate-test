'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import sourceResultsComponent from './sourceResults.component';
import sourceResultsService from './sourceResults.svc';

let sourceResults = angular.module('sourceResults', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.sourceinspection.sourceresults', {
                url: '/sourceresults',
                template: '<sourceresults></sourceresults>'
            });
    })
.directive('sourceresults', sourceResultsComponent)
.factory('sourceResultsService', sourceResultsService.factory);

export default sourceResults;