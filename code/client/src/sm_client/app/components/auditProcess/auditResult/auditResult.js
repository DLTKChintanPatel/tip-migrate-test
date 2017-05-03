'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import auditResultComponent from './auditResult.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as jQueryUi from 'jquery-ui';
import * as dx from 'DevExpress';
import auditResultService from './auditResult.svc';
import 'angular-ui-sortable';

let auditResult = angular.module('auditResult', [
	'ui.router','dx','ngSanitize','app.common','ui.sortable'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.auditprocess.auditresult', {
                url: '/auditresult',
                template: '<auditresult></auditresult>'
            });
    })
.directive('auditresult', auditResultComponent)
.factory('auditResultService', auditResultService.factory);

export default auditResult;
