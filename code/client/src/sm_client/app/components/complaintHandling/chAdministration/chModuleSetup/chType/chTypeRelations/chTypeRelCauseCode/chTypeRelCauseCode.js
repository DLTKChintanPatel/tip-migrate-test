// LINT_TAG 8FC7DDF9B975721454CF0504B2EF257994E1F36FA397B20D37D6396A10A48098
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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
