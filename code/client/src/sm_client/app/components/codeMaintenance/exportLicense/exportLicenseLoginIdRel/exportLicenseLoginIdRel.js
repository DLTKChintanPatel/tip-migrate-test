// LINT_TAG 7CFFD204B3E461EDE20DB6B0DCD9DB409C9ED00E63BBCF8ADA2D554B668D9877
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import exportLicenseLoginIdRelComponent from './exportLicenseLoginIdRel.component';
import exportLicenseLoginIdRelService from './exportLicenseLoginIdRel.svc';

import loginIdFindForm from '../../../common/loginIdFindForm/loginIdFindForm';


let exportLicenseLoginIdRel = angular.module('exportLicenseLoginIdRel', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    loginIdFindForm.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.exportlicense.exportlicenseloginidrel', {
                url: '/exportlicenseloginidrel',
                params: {
                    redirectToState: null
                },
                template: '<exportlicenseloginidrel></exportlicenseloginidrel>'
            });
    })
    .directive('exportlicenseloginidrel', exportLicenseLoginIdRelComponent)
    .factory('exportLicenseLoginIdRelService', exportLicenseLoginIdRelService.factory);

export default exportLicenseLoginIdRel;