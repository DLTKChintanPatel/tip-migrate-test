// LINT_TAG DB7DA17A16721E81B25C0C0BDA0ECF28CD587048E6E1AE7609033E7F802E86B6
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