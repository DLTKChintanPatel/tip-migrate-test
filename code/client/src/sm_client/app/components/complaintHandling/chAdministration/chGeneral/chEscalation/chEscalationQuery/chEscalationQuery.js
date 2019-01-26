// LINT_TAG FDA66F29722DCBEEB9ED804DFB5A5D0A62160E722D61B270EB1BE4F8E3E59A17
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