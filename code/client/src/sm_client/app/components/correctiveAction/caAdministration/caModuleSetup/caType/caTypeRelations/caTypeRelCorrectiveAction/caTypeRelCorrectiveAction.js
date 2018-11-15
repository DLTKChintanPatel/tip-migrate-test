// LINT_TAG E4695A495274988B3B51F3A87A0A6DF6B94DC17542AD16B2B38A1ABCD4E6E0D2
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import caTypeRelCorrectiveActionComponent from './caTypeRelCorrectiveAction.component';
import caTypeRelCorrectiveActionService from './caTypeRelCorrectiveAction.svc';
import caCodeFindForm from '../../../../../../common/caCodeFindForm/caCodeFindForm';

let caTypeRelCorrectiveAction = angular.module('caTypeRelCorrectiveAction', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', caCodeFindForm.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.catype.catyperelations.catyperelcorrectiveaction', {
                url: '/catyperelcorrectiveaction',
                template: '<catyperelcorrectiveaction></catyperelcorrectiveaction>'
            });
    })
    .directive('catyperelcorrectiveaction', caTypeRelCorrectiveActionComponent)
    .factory('caTypeRelCorrectiveActionService', caTypeRelCorrectiveActionService.factory);

export default caTypeRelCorrectiveAction;
