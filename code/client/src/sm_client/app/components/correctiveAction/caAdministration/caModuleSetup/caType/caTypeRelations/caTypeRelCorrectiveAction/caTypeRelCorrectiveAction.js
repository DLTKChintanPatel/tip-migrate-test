// LINT_TAG 7FD0E93634D91380B357B66DD0786480C426BCF87DA6B0BA13C9C9DC0C90B1E8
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
