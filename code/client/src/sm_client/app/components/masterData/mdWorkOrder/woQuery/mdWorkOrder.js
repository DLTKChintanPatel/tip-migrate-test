'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import woQueryComponent from './woQuery.component';
import woQueryService from './woQuery.svc';

let woQuery = angular.module('woQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.masterdata.mdworkorder.woquery', {
                url: '/woquery',
                template: '<woquery></woquery>'
            });
    })
.directive('woquery', woQueryComponent)
.factory('woQueryService', woQueryService.factory);

export default woQuery;