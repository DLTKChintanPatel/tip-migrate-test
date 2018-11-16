// LINT_TAG 77C3C774F1C550610849DA09F9F55CA6BDB72F34E53B2B18DD2E8C271C955711
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import caTypeRelProcessCodeComponent from './caTypeRelProcessCode.component';
import caTypeRelProcessCodeService from './caTypeRelProcessCode.svc';
import processCodeFindFormModule from '../../../../../../common/processCodeFindForm/processCodeFindForm';

let caTypeRelProcessCode = angular.module('caTypeRelProcessCode', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
        processCodeFindFormModule.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.catype.catyperelations.catyperelprocesscode', {
                url: '/catyperelprocesscode',
                template: '<catyperelprocesscode></catyperelprocesscode>'
            });
    })
    .directive('catyperelprocesscode', caTypeRelProcessCodeComponent)
    .factory('caTypeRelProcessCodeService', caTypeRelProcessCodeService.factory);

export default caTypeRelProcessCode;
