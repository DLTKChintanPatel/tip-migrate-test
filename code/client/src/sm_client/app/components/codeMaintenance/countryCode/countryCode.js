// LINT_TAG B8029BDCFB70B0532D5CB9B3CD2804775BC7E44081C9042DCCF02FC77CE2B39A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import countryCodeComponent from './countryCode.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import countryCodeQuery from './countryCodeQuery/countryCodeQuery';
import countryCodeList from './countryCodeList/countryCodeList';
import countryCodeFormView from './countryCodeFormView/countryCodeFormView';
import countryCodeService from './countryCode.svc';
import countryCodeDomain from './countryCode.domain';
import messageDialogBox from '../../messageDialogBox/messageDialogBox'
import 'angular-ui-sortable';

let countryCode = angular.module('countryCode', [
    'ui.router',
    'ui.bootstrap',
    countryCodeQuery.name,
    countryCodeList.name,
    countryCodeFormView.name,
    messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.countrycode', {
                abstract: true,
                url: '/countrycode',
                template: '<countrycode></countrycode>'
            });
    })
.directive('countrycode', countryCodeComponent)
.factory('countryCodeDomain', countryCodeDomain.factory)
.factory('countryCodeService', countryCodeService.factory)
export default countryCode;