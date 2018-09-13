// LINT_TAG 7CC4C3F6D06E61388FAE2672BBC13D0AEE810BBF6E8B0832A1E315A0A7485DF6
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