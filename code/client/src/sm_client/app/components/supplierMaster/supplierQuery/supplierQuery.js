// LINT_TAG 16A489CCBDBE1796C4B50B325712FF72992E0B286F487E40547D2D6A836539BC
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../grid/grid';
import supplierQueryComponent from './supplierQuery.component';
import supplierQueryService from './supplierQuery.svc';
import queryBuilder from '../../common/queryBuilder/queryBuilder';
import MessageDialogBox from '../../messageDialogBox/messageDialogBox';

let supplierQuery = angular.module('supplierquery', [
	'ui.router','dx','ngSanitize','app.common', 'grid', 'querybuilder', MessageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.suppliermaster.supplierquery', {
                url: '/supplierquery',
                template: '<supplierquery></supplierquery>'
            });
    })
.directive('supplierquery', supplierQueryComponent)
.factory('supplierQueryService', supplierQueryService.factory);

export default supplierQuery;