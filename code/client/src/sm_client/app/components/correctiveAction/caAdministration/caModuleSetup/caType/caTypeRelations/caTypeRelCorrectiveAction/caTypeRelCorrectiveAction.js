// LINT_TAG 8E82EBF8F8B04738060D4BD25CF230B876E61CF10FE5372E038162E92387394A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import caTypeRelCorrectiveActionComponent from './caTypeRelCorrectiveAction.component';
import caTypeRelCorrectiveActionService from './caTypeRelCorrectiveAction.svc';
//import correctiveActionFindFormModule from '../../../../../../common/correctiveActionFindForm/correctiveActionFindForm';

let caTypeRelCorrectiveAction = angular.module('caTypeRelCorrectiveAction', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
        //correctiveActionFindFormModule.name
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
