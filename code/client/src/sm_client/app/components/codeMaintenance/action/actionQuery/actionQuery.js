// LINT_TAG C0E44E7810E4B31E52EC76B5645FB1EF61AF58B42D3925B97715CEE9452BC116
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import actionQueryComponent from './actionQuery.component';
import actionQueryService from './actionQuery.svc';

let actionQuery = angular.module('actionQuery', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.action.actionquery', {
                url: '/actionquery',
                template: '<actionquery></actionquery>'
            });
    })
.directive('actionquery', actionQueryComponent)
.factory('actionQueryService', actionQueryService.factory);

export default actionQuery;
