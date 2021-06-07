// LINT_TAG B0FAF4A499F62CC3D3352B05FC16E1E94775E1EAA1530F165621BFFE948CEE04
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
