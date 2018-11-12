// LINT_TAG 8643DF41589EC6010F6968BEB0AA797089E837B3FDCB26086E2467DEDF7616BC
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
