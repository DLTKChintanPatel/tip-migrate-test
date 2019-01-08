// LINT_TAG F1FCAD9779D042368C3F9918CBF3193DB6A5AA316CF83BEB97FA4C0696FD50DA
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