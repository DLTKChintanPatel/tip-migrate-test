// LINT_TAG 6814226A82F67E9765FD6ABBE884D1971AA237CBF93931E91AF24A1724789EFE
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