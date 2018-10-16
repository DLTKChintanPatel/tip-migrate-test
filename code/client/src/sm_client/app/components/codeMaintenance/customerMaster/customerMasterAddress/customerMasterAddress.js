// LINT_TAG 16F13C84692BE802368C63FD618A50D5F61BE18CA49935A5F429B790087E6F1D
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