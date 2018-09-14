// LINT_TAG C0B66897047F014A05578E8E8FB1ADC1F7ED3431AD4AD18ABDA79B5A9FA43224
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import loginIdDetailsComponent from './loginIdDetails.component';
import loginIdDetailsService from './loginIdDetails.svc';

let loginIdDetails = angular.module('loginIdDetails', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.loginid.loginiddetails', {
                url: '/loginiddetails',
                template: '<loginiddetails></loginiddetails>'
            });
    })
.directive('loginiddetails', loginIdDetailsComponent)
.factory('loginIdDetailsService', loginIdDetailsService.factory);

export default loginIdDetails;