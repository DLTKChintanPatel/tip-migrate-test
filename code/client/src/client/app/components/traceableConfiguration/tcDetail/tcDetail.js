'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import tcDetailComponent from './tcDetail.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/bower-devextreme';

let tcDetailModule = angular.module('tcDetail', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.traceableconfiguration.tcdetail', {
                url: '/tcdetail',
                template: '<tcdetail></tcdetail>'
            });
    })
.directive('tcdetail', tcDetailComponent);

export default tcDetailModule;
