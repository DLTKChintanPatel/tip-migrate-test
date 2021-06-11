// LINT_TAG 6FD1D3658176D8DE7F13C1994F297CC5170B0C8F4E9CCD976A2C93F4E157DBE2
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import rskTypeActivationComponent from './rskTypeActivation.component';
import rskTypeActivationService from './rskTypeActivation.svc';
import loginIdFindForm from '../../../../../common/loginIdFindForm/loginIdFindForm';
import reassigneeFindForm from '../../../../../common/reassigneeFindForm/reassigneeFindForm';

let rskTypeActivation = angular.module('rskTypeActivation', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    loginIdFindForm.name, reassigneeFindForm.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rsktype.rsktypeactivation', {
                "url":      '/rsktypeactivation',
                "template": '<rsktypeactivation></rsktypeactivation>'
            });
    })
    .directive('rsktypeactivation', rskTypeActivationComponent)
    .factory('rskTypeActivationService', rskTypeActivationService.factory);

export default rskTypeActivation;
