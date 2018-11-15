// LINT_TAG 97159A0CAD27F7CE3B3127EBB346CE4A2AE9555CBDB23F8D5C53ED8CD5652206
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
