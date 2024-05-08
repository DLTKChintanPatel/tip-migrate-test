'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

import tcListComponent from './tcList.component';
import tcListService from './tcList.svc';

let tcListModule = angular.module('tcList', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.traceableconfiguration.tclist', {
                url: '/tclist',
                params: { data: null },
                template: '<tclist></tclist>'
            });
    })
.directive('tclist', tcListComponent)
.factory('tcListService', tcListService.factory);



export default tcListModule;
