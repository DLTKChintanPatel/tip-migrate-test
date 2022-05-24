// LINT_TAG C24D9DCB167148AC7CA9F10E29B543C1CDEA55A1E938D8FED5E3E0621A301F8
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import chTypeRelProgramCodeComponent from './chTypeRelProgramCode.component';
import chTypeRelProgramCodeService from './chTypeRelProgramCode.svc';
import causeCodeFindFormModule from '../../../../../../common/causeCodeFindForm/causeCodeFindForm';

let chTypeRelProgramCode = angular.module('chTypeRelProgramCode', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
        causeCodeFindFormModule.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chtype.chtyperelations.chtyperelprogramcode', {
                url: '/chtyperelprogramcode',
                template: '<chtyperelprogramcode></chtyperelprogramcode>'
            });
    })
    .directive('chtyperelprogramcode', chTypeRelProgramCodeComponent)
    .factory('chTypeRelProgramCodeService', chTypeRelProgramCodeService.factory);

export default chTypeRelProgramCode;
