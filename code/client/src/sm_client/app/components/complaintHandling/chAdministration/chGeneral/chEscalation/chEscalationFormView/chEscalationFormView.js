// LINT_TAG C8EA5EDCFA806F27B85D725B49EFB1412FEA4C89E0BA1B939E3F1AD48A3B74D8
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import chEscalationFormViewComponent from './chEscalationFormView.component';
import chEscalationFormViewService from './chEscalationFormView.svc';
import { loginIdFindForm } from '../../../../../common/loginIdFindForm/loginIdFindForm';

let chEscalationFormView = angular.module('chEscalationFormView', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'loginidfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chescalation.chescalationformview', {
                "url":      '/chescalationformview',
                "template": '<chescalationformview></chescalationformview>'
            });
    })
    .directive('chescalationformview', chEscalationFormViewComponent)
    .factory('chEscalationFormViewService', chEscalationFormViewService.factory);

export default chEscalationFormView;