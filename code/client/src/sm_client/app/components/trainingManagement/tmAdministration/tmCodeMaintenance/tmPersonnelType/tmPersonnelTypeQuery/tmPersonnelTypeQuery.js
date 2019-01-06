// LINT_TAG DA835A4EE715CF3FB293B01AD7E7CDB3BB95FE78F20FAC2A2C51F55CFD2AE41A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../../../grid/grid';
import tmPersonnelTypeQueryComponent from './tmPersonnelTypeQuery.component';
import tmPersonnelTypeQueryService from './tmPersonnelTypeQuery.svc';

let tmPersonnelTypeQuery = angular.module('tmPersonnelTypeQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider 
            .state('app.trainingmanagement.tmpersonneltype.tmpersonneltypequery', {
                url: '/tmpersonneltypequery',
                template: '<tmpersonneltypequery></tmpersonneltypequery>'
            });
    })
.directive('tmpersonneltypequery', tmPersonnelTypeQueryComponent)
.factory('tmPersonnelTypeQueryService', tmPersonnelTypeQueryService.factory);

export default tmPersonnelTypeQuery;