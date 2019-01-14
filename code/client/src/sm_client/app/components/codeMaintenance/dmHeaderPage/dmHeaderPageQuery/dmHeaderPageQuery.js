// LINT_TAG F5120E218F3C0EA2D4F16551993D4D4AD39CC03A0B54461374193149A5DD9898
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import dmHeaderPageQueryComponent from './dmHeaderPageQuery.component';
import dmHeaderPageQueryService from './dmHeaderPageQuery.svc';

let dmHeaderPageQuery = angular.module('dmHeaderPageQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.dmheaderpage.dmheaderpagequery', {
                url: '/dmheaderpagequery',
                template: '<dmheaderpagequery></dmheaderpagequery>'
            });
    })
.directive('dmheaderpagequery', dmHeaderPageQueryComponent)
.factory('dmHeaderPageQueryService', dmHeaderPageQueryService.factory);

export default dmHeaderPageQuery;