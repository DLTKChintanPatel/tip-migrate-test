// LINT_TAG B8029BDCFB70B0532D5CB9B3CD2804775BC7E44081C9042DCCF02FC77CE2B39A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import countryCodeComponent from './countryCode.component';
import 'angular-sanitize';
import countryCodeService from './countryCode.svc';
import countryCodeDomain from './countryCode.domain';

let countryCode = angular.module('countryCode', [
    'ui.router',
    'ui.bootstrap'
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
