// LINT_TAG 70ABD2439C01C6F6E98C5A6549805805E35DE0302BE733055E103A976968C5D1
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