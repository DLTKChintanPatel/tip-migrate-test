'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import auditTypeListComponent from './auditTypeList.component';
import auditTypeListService from './auditTypeList.svc';

let auditTypeList = angular.module('auditTypeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.auditprocess.audittypelist', {
                url: '/audittypelist',
                template: '<audittypelist></audittypelist>'
            });
    })
.directive('audittypelist', auditTypeListComponent)
.factory('auditTypeListService', auditTypeListService.factory);

export default auditTypeList;
