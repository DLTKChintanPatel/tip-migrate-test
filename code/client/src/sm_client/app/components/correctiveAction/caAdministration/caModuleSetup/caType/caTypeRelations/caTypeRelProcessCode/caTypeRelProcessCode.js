// LINT_TAG 36D751C87C2EAE29BF993E447CFE766EDB4CCB5D5C3BC557DCCE20C12D7DFECB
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
