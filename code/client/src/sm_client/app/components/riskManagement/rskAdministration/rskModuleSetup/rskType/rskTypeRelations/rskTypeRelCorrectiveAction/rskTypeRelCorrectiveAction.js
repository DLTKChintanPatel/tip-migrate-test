// LINT_TAG 57E8E8C61FFBCE838D62FBF147D1F393BE37C3C04C16AB88132D389199C0D45C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import rskTypeRelCorrectiveActionComponent from './rskTypeRelCorrectiveAction.component';
import rskTypeRelCorrectiveActionService from './rskTypeRelCorrectiveAction.svc';
import rskCodeFindForm from '../../../../../../common/rskCodeFindForm/rskCodeFindForm';

let rskTypeRelCorrectiveAction = angular.module('rskTypeRelCorrectiveAction', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', rskCodeFindForm.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rsktype.rsktyperelations.rsktyperelcorrectiveaction', {
                url: '/rsktyperelcorrectiveaction',
                template: '<rsktyperelcorrectiveaction></rsktyperelcorrectiveaction>'
            });
    })
    .directive('rsktyperelcorrectiveaction', rskTypeRelCorrectiveActionComponent)
    .factory('rskTypeRelCorrectiveActionService', rskTypeRelCorrectiveActionService.factory);

export default rskTypeRelCorrectiveAction;
