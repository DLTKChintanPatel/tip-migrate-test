// LINT_TAG FC9D127682496F4FADDA0CB41DB8E7BE9E00297981246F8BA456B2378E293033
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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