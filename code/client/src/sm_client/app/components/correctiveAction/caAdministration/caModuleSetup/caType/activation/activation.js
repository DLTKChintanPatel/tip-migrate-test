// LINT_TAG 367EF42BF1796A5B5F79C78EB72B7B3CDB59684A7292C5F3511E3ADED0D64C15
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