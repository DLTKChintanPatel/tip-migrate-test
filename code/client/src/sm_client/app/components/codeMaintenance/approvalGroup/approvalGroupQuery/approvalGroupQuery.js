// LINT_TAG E65E09E03E60FC97B43065460A48481CD0BC2A6482360FC0234B413707E1025D
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import approvalGroupQueryComponent from './approvalGroupQuery.component';
import approvalGroupQueryService from './approvalGroupQuery.svc';

let approvalGroupQuery = angular.module('approvalGroupQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.approvalgroup.approvalgroupquery', {
                url: '/approvalgroupquery',
                template: '<approvalgroupquery></approvalgroupquery>'
            });
    })
.directive('approvalgroupquery', approvalGroupQueryComponent)
.factory('approvalGroupQueryService', approvalGroupQueryService.factory);

export default approvalGroupQuery;