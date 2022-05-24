// LINT_TAG 7CEBB2B44BE16B80C9BAF0BF93A062211022E327E6614DE41C9562899F4D4139
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import sessionVariablesComponent from './sessionVariables.component';
import sessionVariablesService from './sessionVariables.svc';
import dmTypeFindForm from '../../common/dmTypeFindForm/dmTypeFindForm';
//import dmProcessDomain from '../dmProcess.domain';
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
    //S.factory( 'dmprocessdomain', dmProcessDomain.factory )
    .factory('sessionVariablesService', sessionVariablesService.factory);

export default sessionVariables;