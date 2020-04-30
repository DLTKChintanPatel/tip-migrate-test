// LINT_TAG 33F393FABD95C9165AA73822FC69F7466C7A243B21EBDC8E632BE5D686686B6B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import caCategoryQueryComponent from './caCategoryQuery.component';
import caCategoryQueryService from './caCategoryQuery.svc';

let caCategoryQuery = angular.module('caCategoryQuery', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.cacategory.cacategoryquery', {
                url: '/cacategoryquery',
                template: '<cacategoryquery></cacategoryquery>'
            });
    })
.directive('cacategoryquery', caCategoryQueryComponent)
.factory('caCategoryQueryService', caCategoryQueryService.factory);

export default caCategoryQuery;