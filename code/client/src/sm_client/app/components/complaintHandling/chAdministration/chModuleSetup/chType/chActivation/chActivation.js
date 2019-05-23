// LINT_TAG 912434D2AB370F6D70FD1C583530E384F89E963E1A3E7263B209A41888B1A497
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