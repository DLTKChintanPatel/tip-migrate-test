// LINT_TAG 590E20F757A1CA3190D6EE2C99AE9192162FF1688F07FE433CEC00E4DEB10098
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import activationComponent from './activation.component';
import activationService from './activation.svc';
import loginIdFindForm from '../../../../../common/loginIdFindForm/loginIdFindForm';

let activation = angular.module('activation', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
        loginIdFindForm.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.catype.activation', {
                url: '/activation',
                template: '<activation></activation>'
            });
    })
    .directive('activation', activationComponent)
    .factory('activationService', activationService.factory);

export default activation;