// LINT_TAG 16842733F45E1BD5A9FD9D96B1070BA4914AE683E59EC3FD093DA1D3F0F23EF9
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import dispositionCodeListComponent from './dispositionCodeList.component';
import dispositionCodeListService from './dispositionCodeList.svc';

let dispositionCodeList = angular.module('dispositionCodeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.dispositioncode.dispositioncodelist', {
                url: '/dispositioncodelist',
                template: '<dispositioncodelist></dispositioncodelist>'
            });
    })
.directive('dispositioncodelist', dispositionCodeListComponent)
.factory('dispositionCodeListService', dispositionCodeListService.factory);

export default dispositionCodeList;