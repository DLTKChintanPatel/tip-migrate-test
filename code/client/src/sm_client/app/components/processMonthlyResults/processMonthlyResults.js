'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import processMonthlyResultsComponent from './processMonthlyResults.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import receivingDelivery from './receivingDelivery/receivingDelivery';
import receivingQuality from './receivingQuality/receivingQuality'
import processMonthlyResultsDomain from './processMonthlyResults.domain';
import 'angular-ui-sortable';

let processMonthlyResults = angular.module('app.processmonthlyresults', [
    'ui.router',
    'ui.bootstrap',
     receivingDelivery.name,
     receivingQuality.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.processmonthlyresults', {
                abstract: true,
                url: '/processmonthlyresults',
                template: '<processmonthlyresults></processmonthlyresults>'
            });
    })
.directive('processmonthlyresults', processMonthlyResultsComponent)
.factory('processmonthlyresultsdomain', processMonthlyResultsDomain.factory);
export default processMonthlyResults;