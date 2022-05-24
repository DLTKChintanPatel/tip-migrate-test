// LINT_TAG DD1E59788420542A6867E7FF7DAFC4E8B165C0C2A5381EC4D1341F6B3A836A98
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
