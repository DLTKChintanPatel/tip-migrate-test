// LINT_TAG 6BB56874008D8F73B1FA1379B7C9770925EA1DFC925B21D9CAD37166212FA438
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