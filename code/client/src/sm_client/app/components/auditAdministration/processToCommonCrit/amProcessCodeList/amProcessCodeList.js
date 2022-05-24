// LINT_TAG 5D51C72DBF1783D07383F852654DA67507E75958ED233685F60260F9372343D5
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import amProcessCodeListComponent from './amProcessCodeList.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import amProcessCodeListService from './amProcessCodeList.svc';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';

let amprocesscodelist = angular.module('amprocesscodelist', [
	'ui.router','dx','ngSanitize','app.common','ui.sortable',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.amprocesstocommonrelation.amprocesscodelist', {
                url: '/amprocesscodelist',
                template: '<amprocesscodelist></amprocesscodelist>'
            });
    })
.directive('amprocesscodelist', amProcessCodeListComponent)
.factory('amProcessCodeListService', amProcessCodeListService.factory);

export default amprocesscodelist;
