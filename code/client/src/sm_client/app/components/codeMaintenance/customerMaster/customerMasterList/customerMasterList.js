// LINT_TAG 57B815EC93FE4C17126C1EF41E142923A4AC024EAF32684C4CC3B69A55D2466D
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import customerMasterListComponent from './customerMasterList.component';
import customerMasterListService from './customerMasterList.svc';

let customerMasterList = angular.module('customerMasterList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.customermaster.customermasterlist', {
                url: '/customermasterlist',
                template: '<customermasterlist></customermasterlist>'
            });
    })
.directive('customermasterlist', customerMasterListComponent)
.factory('customerMasterListService', customerMasterListService.factory);

export default customerMasterList;