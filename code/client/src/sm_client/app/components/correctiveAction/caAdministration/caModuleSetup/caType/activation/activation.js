// LINT_TAG B94B51640F8114EC665D2FA859F617B2C4F2AB9598D9E21817765E142D4E5C8D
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