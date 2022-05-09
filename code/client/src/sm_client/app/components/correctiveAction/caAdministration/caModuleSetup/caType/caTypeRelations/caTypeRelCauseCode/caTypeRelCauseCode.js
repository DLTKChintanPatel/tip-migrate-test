// LINT_TAG 52D903835EC38970652FFA65B4C1707C417C7AA040A19077FFF13F9F07D51DAE
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
