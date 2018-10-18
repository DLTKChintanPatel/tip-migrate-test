// LINT_TAG 6AA45106BC58BA0D45941921270CAE57279728D0F8C101784F85ED9D7FB0D4DF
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