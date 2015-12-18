'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import tcListComponent from './tcList.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/bower-devextreme';
import TCListService from './tcList.svc';
let tcListModule = angular.module('tcList', [
	'ui.router', 'ui.bootstrap', TCListService.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.traceableconfiguration.tclist', {
                url: '/tclist',
                template: '<tclist></tclist>'
            });
    })
.directive('tclist', tcListComponent);

export default tcListModule;
