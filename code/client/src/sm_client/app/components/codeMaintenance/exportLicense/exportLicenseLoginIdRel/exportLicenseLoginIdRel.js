// LINT_TAG 793BC7F730B9143C3291B3A12C092C721C12B66032873E25A0970D6DDB2D3185
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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