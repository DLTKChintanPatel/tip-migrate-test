// LINT_TAG 7A4AE8F3DAE050E8A5C40BB7D90FC67D1EE661720DCD2C1712B99F2644F3D37C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import customerMasterAddressComponent from './customerMasterAddress.component';
import customerMasterAddressService from './customerMasterAddress.svc';

let customerMasterAddress = angular.module('customerMasterAddress', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.customermaster.customermasteraddress', {
                url: '/customermasteraddress',
                template: '<customermasteraddress></customermasteraddress>'
            });
    })
.directive('customermasteraddress', customerMasterAddressComponent)
.factory('customerMasterAddressService', customerMasterAddressService.factory);

export default customerMasterAddress;