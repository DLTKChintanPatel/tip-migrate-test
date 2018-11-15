// LINT_TAG 8F565B38823EFC1A461920F776136137E19420DB2542EED5247C1AD66678F2F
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
