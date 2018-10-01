// LINT_TAG A62164C8640BC3F1BAC0068C49A750965B831B2A0E33E3F77CF6F7A2B9036673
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
import countryCodeFindForm from '../../../common/countryCodeFindForm/countryCodeFindForm';

let loginIdDetails = angular.module('loginIdDetails', [
    'ui.router','dx','ngSanitize','app.common', 'grid',
    countryCodeFindForm.name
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