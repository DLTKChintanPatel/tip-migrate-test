// LINT_TAG 315A0F361B9AA2CA28EB7202AF635B8308F28DE606DCE7B77E5845478819658C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import correctiveActionCodeListComponent from './correctiveActionCodeList.component';
import correctiveActionCodeListService from './correctiveActionCodeList.svc';

let correctiveActionCodeList = angular.module('correctiveActionCodeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.correctiveactioncode.correctiveactioncodelist', {
                url: '/correctiveactioncodelist',
                template: '<correctiveactioncodelist></correctiveactioncodelist>'
            });
    })
.directive('correctiveactioncodelist', correctiveActionCodeListComponent)
.factory('correctiveActionCodeListService', correctiveActionCodeListService.factory);

export default correctiveActionCodeList;