// LINT_TAG 72964950AC9FDE002F20832CE928CA276EAD8EF80E961C44A44720F49ECD536F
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