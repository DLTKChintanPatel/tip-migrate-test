// LINT_TAG F1A143F0B238A1DC8754435A2BD7A7AF3ED909DB3553C02204C6D2CBE0C8FD1E
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import tmEscalationFormViewComponent from './tmEscalationFormView.component';
import tmEscalationFormViewService from './tmEscalationFormView.svc';
import loginIdFindForm from '../../../../../common/loginIdFindForm/loginIdFindForm';

let tmEscalationFormView = angular.module('tmEscalationFormView', [
    'ui.router','dx','ngSanitize','app.common',
    loginIdFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.tmescalation.tmescalationformview', {
                url: '/tmescalationformview',
                template: '<tmescalationformview></tmescalationformview>'
            });
    })
.directive('tmescalationformview', tmEscalationFormViewComponent)
.factory('tmEscalationFormViewService', tmEscalationFormViewService.factory);

export default tmEscalationFormView;