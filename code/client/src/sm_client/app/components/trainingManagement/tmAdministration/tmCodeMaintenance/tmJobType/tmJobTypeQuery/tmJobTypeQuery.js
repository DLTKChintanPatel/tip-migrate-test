'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../../../grid/grid';
import tmJobTypeQueryComponent from './tmJobTypeQuery.component';
import tmJobTypeQueryService from './tmJobTypeQuery.svc';

let tmJobTypeQuery = angular.module('tmJobTypeQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider 
            .state('app.trainingmanagement.tmjobtype.tmjobtypequery', {
                url: '/tmjobtypequery',
                template: '<tmjobtypequery></tmjobtypequery>'
            });
    })
.directive('tmjobtypequery', tmJobTypeQueryComponent)
.factory('tmJobTypeQueryService', tmJobTypeQueryService.factory);

export default tmJobTypeQuery;