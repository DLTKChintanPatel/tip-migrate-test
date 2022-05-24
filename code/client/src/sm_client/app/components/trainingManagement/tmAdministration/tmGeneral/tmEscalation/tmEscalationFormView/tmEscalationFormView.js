// LINT_TAG BAD3D4B118B8904AAE90050D61F9AF9147D167D129FD12665053ED18F87A99CE
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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