// LINT_TAG 2DBE9FBEB04ACEE4A493DA3347B2397C20E8876395FFEA5872F2EFAB875804CB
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
