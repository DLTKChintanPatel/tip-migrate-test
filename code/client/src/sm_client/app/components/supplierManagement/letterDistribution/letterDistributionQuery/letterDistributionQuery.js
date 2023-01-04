// LINT_TAG 3AA47AD0B73069D6E7AB9A104525A188A629CD2ED9A0E1BEBEDC2A8E216A448F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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