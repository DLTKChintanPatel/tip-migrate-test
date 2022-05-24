// LINT_TAG 6EDC166E365A005C1AC58D808DA78990ECBF29651FF1A0A9F94DC56BBBD8AA1D
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import loginIdDetailsComponent from './loginIdDetails.component';
import loginIdDetailsService from './loginIdDetails.svc';
import countryCodeFindForm from '../../../common/countryCodeFindForm/countryCodeFindForm';
import infoDrilldownForm from '../../../common/infoDrilldownForm/infoDrilldownForm';

let loginIdDetails = angular.module('loginIdDetails', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'infodrilldownform',
    countryCodeFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.loginid.loginiddetails', {
                "url":      '/loginiddetails',
                "template": '<loginiddetails></loginiddetails>'
            });
    })
    .directive('loginiddetails', loginIdDetailsComponent)
    .factory('loginIdDetailsService', loginIdDetailsService.factory);

export default loginIdDetails;