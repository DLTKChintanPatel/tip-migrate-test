// LINT_TAG 1C1DBD55A16166E4022C18220559B31AFF8657734B5D0578D7D1F8DC84F31C79
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import chActivationComponent from './chActivation.component';
import chActivationService from './chActivation.svc';
import loginIdFindForm from '../../../../../common/loginIdFindForm/loginIdFindForm';
import reassigneeFindForm from '../../../../../common/reassigneeFindForm/reassigneeFindForm';

let chActivation = angular.module('chActivation', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    loginIdFindForm.name,
    reassigneeFindForm.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chtype.chactivation', {
                "url":      '/chactivation',
                "template": '<chactivation></chactivation>'
            });
    })
    .directive('chactivation', chActivationComponent)
    .factory('chActivationService', chActivationService.factory);

export default chActivation;