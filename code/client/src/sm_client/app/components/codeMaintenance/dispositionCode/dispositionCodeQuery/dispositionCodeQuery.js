// LINT_TAG F5120E218F3C0EA2D4F16551993D4D4AD39CC03A0B54461374193149A5DD9898
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import dispositionCodeQueryComponent from './dispositionCodeQuery.component';
import dispositionCodeQueryService from './dispositionCodeQuery.svc';

let dispositionCodeQuery = angular.module('dispositionCodeQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.dispositioncode.dispositioncodequery', {
                url: '/dispositioncodequery',
                template: '<dispositioncodequery></dispositioncodequery>'
            });
    })
.directive('dispositioncodequery', dispositionCodeQueryComponent)
.factory('dispositionCodeQueryService', dispositionCodeQueryService.factory);

export default dispositionCodeQuery;