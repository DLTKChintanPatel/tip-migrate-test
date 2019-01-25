// LINT_TAG CECABBD05A1CD2A7E05CBDAEE855E63D2F557554C1E3476A3128740C8F0D2212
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