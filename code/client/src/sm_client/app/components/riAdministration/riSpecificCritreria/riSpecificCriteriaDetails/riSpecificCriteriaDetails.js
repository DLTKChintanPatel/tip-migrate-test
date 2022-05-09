// LINT_TAG 45A8923296A9A717878D95310686ABC920F115023E6E4481DE56DDD18CEF0AEA
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import riSpecificCriteriaDetailComponent from './riSpecificCriteriaDetails.component';
import riSpecificCriteriaDetailService from './riSpecificCriteriaDetails.svc';
import infoDrilldownForm from '../../../common/infoDrilldownForm/infoDrilldownForm';

let riSpecificCriteriaDetail = angular.module('riSpecificCriteriaDetail', [
	'ui.router','dx','ngSanitize','app.common', 'grid', infoDrilldownForm.name,
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rispecificcriteria.rispecificcriteriadetail', {
                url: '/rispecificcriteriadetail',
                template: '<rispecificcriteriadetail></rispecificcriteriadetail>'
            });
    })
.directive('rispecificcriteriadetail', riSpecificCriteriaDetailComponent)
.factory('riSpecificCriteriaDetailService', riSpecificCriteriaDetailService.factory);

export default riSpecificCriteriaDetail;