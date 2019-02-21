// LINT_TAG 1729025E7E808110DC93DB7A414F2497BFD0177CF33E45F76DBC1EB03D245C2C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import sessionVariablesComponent from './sessionVariables.component';
import sessionVariablesService from './sessionVariables.svc';
import dmTypeFindForm from '../../common/dmTypeFindForm/dmTypeFindForm';
let sessionVariables = angular.module('sessionvariables', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',dmTypeFindForm.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.documentmanagement.sessionvariables', {
                url: '/sessionvariables',
                template: '<sessionvariables></sessionvariables>'
            });
    })
    .directive('sessionvariables', sessionVariablesComponent)
    .factory('sessionVariablesService', sessionVariablesService.factory);

export default sessionVariables;