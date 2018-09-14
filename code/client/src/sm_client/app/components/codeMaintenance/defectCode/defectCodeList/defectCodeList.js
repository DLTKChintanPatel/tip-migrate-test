// LINT_TAG 881F1CD2B9712F7D3A42FA79FB4127380C455C066EB9A1324D1A54DA64438C9D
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