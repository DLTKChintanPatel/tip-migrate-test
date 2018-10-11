// LINT_TAG 565310206EFD9692B8834ED507F8B228DC3958D8BBAE1B30271438C4A34D7346
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import customerMasterQueryComponent from './customerMasterQuery.component';
import customerMasterQueryService from './customerMasterQuery.svc';

let customerMasterQuery = angular.module('customerMasterQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.customermaster.customermasterquery', {
                url: '/customermasterquery',
                template: '<customermasterquery></customermasterquery>'
            });
    })
.directive('customermasterquery', customerMasterQueryComponent)
.factory('customerMasterQueryService', customerMasterQueryService.factory);

export default customerMasterQuery;