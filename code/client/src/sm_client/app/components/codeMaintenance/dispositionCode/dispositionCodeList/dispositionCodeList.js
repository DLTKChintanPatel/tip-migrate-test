// LINT_TAG 1940C53B3A1F3C07A31A64DD9CD685CBDB9F96FD828D86F69649D3B7D07F480A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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