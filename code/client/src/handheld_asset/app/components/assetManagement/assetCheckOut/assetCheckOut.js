'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import assetCheckOutComponent from './assetCheckOut.component';
import assetCheckOutService from './assetCheckOut.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

let assetCheckOutModule = angular.module('assetCheckOut', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.assetmanagement.assetcheckout', {
                url: '/assetcheckout',
                params: { data: null },
                template: '<assetcheckout></assetcheckout>'
            });
    })
.directive('assetcheckout', assetCheckOutComponent)
.factory('assetCheckOutService', assetCheckOutService.factory);


export default assetCheckOutModule;
