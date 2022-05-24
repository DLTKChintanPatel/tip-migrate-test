// LINT_TAG 9F5B1E2CFA42242DD2F5E915185E8370D8F9A2F391EC05318BC1569ADD8BC73E
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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