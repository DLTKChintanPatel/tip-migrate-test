// LINT_TAG BDFE5A93CE046A950C02DF116DAE59A068B56F92D68CC7FD8F4A01A4673076E9
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import chTypeRelSourceCodeComponent from './chTypeRelSourceCode.component';
import chTypeRelSourceCodeService from './chTypeRelSourceCode.svc';
import sourceCodeFindForm from '../../../../../../common/sourceCodeFindForm/sourceCodeFindForm';

let chTypeRelSourceCode = angular.module('chTypeRelSourceCode', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
        sourceCodeFindForm.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chtype.chtyperelations.chtyperelsourcecode', {
                url: '/chtyperelsourcecode',
                template: '<chtyperelsourcecode></chtyperelsourcecode>'
            });
    })
    .directive('chtyperelsourcecode', chTypeRelSourceCodeComponent)
    .factory('chTypeRelSourceCodeService', chTypeRelSourceCodeService.factory);

export default chTypeRelSourceCode;
