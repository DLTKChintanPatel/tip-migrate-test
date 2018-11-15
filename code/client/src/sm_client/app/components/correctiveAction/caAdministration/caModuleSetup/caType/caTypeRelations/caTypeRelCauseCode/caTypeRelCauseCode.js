// LINT_TAG 93276C8FFFF52D0D2605B3E5BEC7B1F9122CC9610B07650EDB8EF39887CB36D4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import caTypeRelCauseCodeComponent from './caTypeRelCauseCode.component';
import caTypeRelCauseCodeService from './caTypeRelCauseCode.svc';
import causeCodeFindFormModule from '../../../../../../common/causeCodeFindForm/causeCodeFindForm';

let caTypeRelCauseCode = angular.module('caTypeRelCauseCode', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
        causeCodeFindFormModule.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.catype.catyperelations.catyperelcausecode', {
                url: '/catyperelcausecode',
                template: '<catyperelcausecode></catyperelcausecode>'
            });
    })
    .directive('catyperelcausecode', caTypeRelCauseCodeComponent)
    .factory('caTypeRelCauseCodeService', caTypeRelCauseCodeService.factory);

export default caTypeRelCauseCode;
