// LINT_TAG 52D903835EC38970652FFA65B4C1707C417C7AA040A19077FFF13F9F07D51DAE
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import rskTypeRelCauseCodeComponent from './rskTypeRelCauseCode.component';
import rskTypeRelCauseCodeService from './rskTypeRelCauseCode.svc';
import causeCodeFindFormModule from '../../../../../../common/causeCodeFindForm/causeCodeFindForm';

let rskTypeRelCauseCode = angular.module('rskTypeRelCauseCode', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
        causeCodeFindFormModule.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rsktype.rsktyperelations.rsktyperelcausecode', {
                url: '/rsktyperelcausecode',
                template: '<rsktyperelcausecode></rsktyperelcausecode>'
            });
    })
    .directive('rsktyperelcausecode', rskTypeRelCauseCodeComponent)
    .factory('rskTypeRelCauseCodeService', rskTypeRelCauseCodeService.factory);

export default rskTypeRelCauseCode;
