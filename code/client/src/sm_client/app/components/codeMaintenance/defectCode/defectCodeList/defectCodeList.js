// LINT_TAG E91A76F9F8F44D73F8A733698A5BB23A1F6FBDC1AE40E90A7DAA422E5004B749
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import defectCodeListComponent from './defectCodeList.component';
import defectCodeListService from './defectCodeList.svc';

let defectCodeList = angular.module('defectCodeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.defectcode.defectcodelist', {
                url: '/defectcodelist',
                template: '<defectcodelist></defectcodelist>'
            });
    })
.directive('defectcodelist', defectCodeListComponent)
.factory('defectCodeListService', defectCodeListService.factory);

export default defectCodeList;