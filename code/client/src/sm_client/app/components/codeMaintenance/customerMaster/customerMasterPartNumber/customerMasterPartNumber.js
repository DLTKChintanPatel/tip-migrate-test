// LINT_TAG 2488C78E061115C728D87E5825E79177C53A85FE59EF727BBBE53338FAF02793
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import customerMasterPartNumberComponent from './customerMasterPartNumber.component';
import customerMasterPartNumberService from './customerMasterPartNumber.svc';

let customerMasterPartNumber = angular.module('customerMasterPartNumber', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.customermaster.customermasterpartnumber', {
                url: '/customermasterpartnumber',
                template: '<customermasterpartnumber></customermasterpartnumber>'
            });
    })
.directive('customermasterpartnumber', customerMasterPartNumberComponent)
.factory('customerMasterPartNumberService', customerMasterPartNumberService.factory);

export default customerMasterPartNumber;