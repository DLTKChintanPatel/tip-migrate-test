// LINT_TAG 1AF0057CC4C20B24CA0046281EF40B8681FFF1581C3CD7F8F48978DA791BD407
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import riClauseIdListComponent from './riClauseIdList.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import riClauseIdListService from './riClauseIdList.svc';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';

let riclauseidlist = angular.module('riclauseidlist', [
	'ui.router','dx','ngSanitize','app.common','ui.sortable',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riclausetocommonrelation.riclauseidlist', {
                url: '/riclauseidlist',
                template: '<riclauseidlist></riclauseidlist>'
            });
    })
.directive('riclauseidlist', riClauseIdListComponent)
.factory('riClauseIdListService', riClauseIdListService.factory);

export default riclauseidlist;
