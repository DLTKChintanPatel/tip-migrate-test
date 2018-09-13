// LINT_TAG 8B58FC3C08081AA03ECE16C5692CCB47AD3B1D24067EFDA23625E42ECD7BF81D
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