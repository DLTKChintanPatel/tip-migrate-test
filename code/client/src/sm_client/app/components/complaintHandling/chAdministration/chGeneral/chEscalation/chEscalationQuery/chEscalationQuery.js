// LINT_TAG CADA5400EA4ADE5F327A6DDE59E8E545BC214323DB27871AD0D977E4CF4746F4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import chEscalationQueryComponent from './chEscalationQuery.component';
import chEscalationQueryService from './chEscalationQuery.svc';

let chEscalationQuery = angular.module('chEscalationQuery', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chescalation.chescalationquery', {
                url: '/chescalationquery',
                template: '<chescalationquery></chescalationquery>'
            });
    })
.directive('chescalationquery', chEscalationQueryComponent)
.factory('chEscalationQueryService', chEscalationQueryService.factory);

export default chEscalationQuery;