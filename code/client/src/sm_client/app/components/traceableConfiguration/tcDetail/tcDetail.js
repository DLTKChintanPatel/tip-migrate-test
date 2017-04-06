'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import tcDetailComponent from './tcDetail.component';
import tcDetailService from './tcDetail.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

let tcDetailModule = angular.module('tcDetail', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.traceableconfiguration.tcdetail', {
                url: '/tcdetail',
                params: { data: null },
                template: '<tcdetail></tcdetail>'
            });
    })
.directive('tcdetail', tcDetailComponent)
.factory('tcDetailService',tcDetailService.factory);


export default tcDetailModule;
