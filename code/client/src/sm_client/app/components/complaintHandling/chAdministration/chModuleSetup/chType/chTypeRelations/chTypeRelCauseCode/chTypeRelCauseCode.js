// LINT_TAG 58B71709064ADF4832FD2C2A89CB3BE659A658B0F8570154A462386D99DCB9E8
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import chTypeRelCauseCodeComponent from './chTypeRelCauseCode.component';
import chTypeRelCauseCodeService from './chTypeRelCauseCode.svc';
import causeCodeFindFormModule from '../../../../../../common/causeCodeFindForm/causeCodeFindForm';

let chTypeRelCauseCode = angular.module('chTypeRelCauseCode', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
        causeCodeFindFormModule.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chtype.chtyperelations.chtyperelcausecode', {
                url: '/chtyperelcausecode',
                template: '<chtyperelcausecode></chtyperelcausecode>'
            });
    })
    .directive('chtyperelcausecode', chTypeRelCauseCodeComponent)
    .factory('chTypeRelCauseCodeService', chTypeRelCauseCodeService.factory);

export default chTypeRelCauseCode;
