// LINT_TAG 25195E95BB0C04DF2C9B0E710E97A0962B20D6F3DBB8F4C0AA26A810C3D84E9A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import customerMasterQueryComponent from './customerMasterQuery.component';
import customerMasterQueryService from './customerMasterQuery.svc';

let customerMasterQuery = angular.module('customerMasterQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.customermaster.customermasterquery', {
                url: '/customermasterquery',
                template: '<customermasterquery></customermasterquery>'
            });
    })
.directive('customermasterquery', customerMasterQueryComponent)
.factory('customerMasterQueryService', customerMasterQueryService.factory);

export default customerMasterQuery;