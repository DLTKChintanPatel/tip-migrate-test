// LINT_TAG 90D08018139E0D76B9C0AEF247536681CE9A80258FC406E914BBD5747B602838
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
                url: '/chactivation',
                template: '<chactivation></chactivation>'
            });
    })
    .directive('chactivation', chActivationComponent)
    .factory('chActivationService', chActivationService.factory);

export default chActivation;