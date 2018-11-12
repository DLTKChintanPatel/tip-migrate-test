// LINT_TAG 510221C61E0B4E55C5D5AB2D9C0FCF42F6B3D301A210A979C6F6DA7D16C3F8DA
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import amProcessCodeListComponent from './amProcessCodeList.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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
