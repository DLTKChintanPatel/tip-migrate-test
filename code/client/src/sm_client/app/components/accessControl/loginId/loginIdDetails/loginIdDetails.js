// LINT_TAG D11BDD714EA8E7E27C8FFC989BD0D904B83F5ED927629CD7CE671B373FC536F8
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
import infoDrilldownForm from '../../../common/infoDrilldownForm/infoDrilldownForm'

let loginIdDetails = angular.module('loginIdDetails', [
    'ui.router','dx','ngSanitize','app.common', 'grid', 'infodrilldownform',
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