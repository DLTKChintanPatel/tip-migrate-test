// LINT_TAG 9B4AC5D3A458BD4E512AD787C84552303D6FE9F797DDDF97D397A323023599A3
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