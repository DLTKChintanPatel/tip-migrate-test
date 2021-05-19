// LINT_TAG DD1E59788420542A6867E7FF7DAFC4E8B165C0C2A5381EC4D1341F6B3A836A98
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import rskTypeRelProcessCodeComponent from './rskTypeRelProcessCode.component';
import rskTypeRelProcessCodeService from './rskTypeRelProcessCode.svc';
import processCodeFindFormModule from '../../../../../../common/processCodeFindForm/processCodeFindForm';

let rskTypeRelProcessCode = angular.module('rskTypeRelProcessCode', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
        processCodeFindFormModule.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rsktype.rsktyperelations.rsktyperelprocesscode', {
                url: '/rsktyperelprocesscode',
                template: '<rsktyperelprocesscode></rsktyperelprocesscode>'
            });
    })
    .directive('rsktyperelprocesscode', rskTypeRelProcessCodeComponent)
    .factory('rskTypeRelProcessCodeService', rskTypeRelProcessCodeService.factory);

export default rskTypeRelProcessCode;
