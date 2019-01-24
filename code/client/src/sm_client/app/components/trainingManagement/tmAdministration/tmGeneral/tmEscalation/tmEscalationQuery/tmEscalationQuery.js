// LINT_TAG 2FCA72DE1D88FB89648FF81FBE08E656EFBE55B77688E72B47009C53AF2348C7
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import tmEscalationQueryComponent from './tmEscalationQuery.component';
import tmEscalationQueryService from './tmEscalationQuery.svc';
import loginIdFindForm from '../../../../../common/loginIdFindForm/loginIdFindForm';

let tmEscalationQuery = angular.module('tmEscalationQuery', [
    'ui.router','dx','ngSanitize','app.common',
    loginIdFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.tmescalation.tmescalationquery', {
                url: '/tmescalationquery',
                template: '<tmescalationquery></tmescalationquery>'
            });
    })
.directive('tmescalationquery', tmEscalationQueryComponent)
.factory('tmEscalationQueryService', tmEscalationQueryService.factory);

export default tmEscalationQuery;