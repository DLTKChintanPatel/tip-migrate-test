// LINT_TAG B5B6E532CE326AC0205A8F9129196E45B8A6DDE0D38481426B2124E45DE9E517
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