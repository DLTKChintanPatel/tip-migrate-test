// LINT_TAG 135FE1D90D632097E226A3DD4EB8CCF57BB468AEA32F5C621D57AEBE744C819F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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