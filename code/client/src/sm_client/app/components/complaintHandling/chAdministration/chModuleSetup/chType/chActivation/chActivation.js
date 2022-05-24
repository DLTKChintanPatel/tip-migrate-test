// LINT_TAG 1EFB3F4C1FE557FEC52D67EBDD00FFC3D1DA8099785C888F3B2562AEAE88AE3A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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