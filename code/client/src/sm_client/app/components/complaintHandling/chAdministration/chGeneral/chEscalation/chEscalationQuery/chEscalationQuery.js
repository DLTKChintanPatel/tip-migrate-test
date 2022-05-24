// LINT_TAG EBD2D04A03F6675BC72E3A627784721AE397B4458110AAC8D04DAEB857203A6
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import chEscalationQueryComponent from './chEscalationQuery.component';
import chEscalationQueryService from './chEscalationQuery.svc';
import complaintFindForm from '../../../../../common/complaintFindForm/complaintFindForm';

let chEscalationQuery = angular.module('chEscalationQuery', [
	'ui.router','dx','ngSanitize','app.common', complaintFindForm.name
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