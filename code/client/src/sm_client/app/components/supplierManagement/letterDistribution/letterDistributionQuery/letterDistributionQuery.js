// LINT_TAG 461E957D7561B55ADCDDBA36D47192F5998ABEB866714DA94075AD0BB0B798DF
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from './../../../grid/grid';
import letterDistributionQueryComponent from './letterDistributionQuery.component';
import letterDistributionQueryService from './letterDistributionQuery.svc';

let letterDistributionQuery = angular.module('letterDistributionQuery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.suppliermanagement.letterdistribution.letterdistributionquery', {
                "url":      '/letterdistributionquery',
                "template": '<letterdistributionquery></letterdistributionquery>',
                "params":   {
                    "accessType": null
                },
            });
    })
    .directive('letterdistributionquery', letterDistributionQueryComponent)
    .factory('letterDistributionQueryService', letterDistributionQueryService.factory);

export default letterDistributionQuery;