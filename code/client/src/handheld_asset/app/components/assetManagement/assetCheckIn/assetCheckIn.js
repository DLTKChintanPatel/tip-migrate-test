'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import assetCheckInComponent from './assetCheckIn.component';
import assetCheckInService from './assetCheckIn.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

let assetCheckInModule = angular.module('assetCheckIn', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.assetmanagement.assetcheckin', {
                url: '/assetcheckin',
                params: { data: null },
                template: '<assetcheckin></assetcheckin>'
            });
    })
.directive('assetcheckin', assetCheckInComponent)
.factory('assetCheckInService', assetCheckInService.factory);


export default assetCheckInModule;
