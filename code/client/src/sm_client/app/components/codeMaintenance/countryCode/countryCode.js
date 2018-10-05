// LINT_TAG CEC29C388CA49F40484E4DA672FBCAF26325DCA1A9701A54782E80790E193ECC
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import countryCodeComponent from './countryCode.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import countryCodeQuery from './countryCodeQuery/countryCodeQuery';
import countryCodeList from './countryCodeList/countryCodeList';
import countryCodeFormView from './countryCodeFormView/countryCodeFormView';
import countryCodeService from './countryCode.svc';
import countryCodeDomain from './countryCode.domain';

import 'angular-ui-sortable';

let countryCode = angular.module('countryCode', [
    'ui.router',
    'ui.bootstrap',
    countryCodeQuery.name,
    countryCodeList.name,
    countryCodeFormView.name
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