// LINT_TAG B1B5D82E521DAD36FD801BEAF753F4838EBDA03184AA1F87DF9C9836CC1B694A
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
import reassigneeFindForm from '../../../../../common/reassigneeFindForm/reassigneeFindForm';

let activation = angular.module('activation', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    loginIdFindForm.name, reassigneeFindForm.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.catype.activation', {
                "url":      '/activation',
                "template": '<activation></activation>'
            });
    })
    .directive('activation', activationComponent)
    .factory('activationService', activationService.factory);

export default activation;