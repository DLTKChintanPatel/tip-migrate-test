// LINT_TAG 400C6E41E9BDB49EEB3F25D03338012F1EB7DF32FF7C1AD098A1A1269937A223
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import codeUsageComponent from './codeUsage.component';
import codeUsageService from './codeUsage.svc';
import processCodeFindForm from '../../../../../common/processCodeFindForm/processCodeFindForm';

let codeUsage = angular.module('codeUsage', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
        processCodeFindForm.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rsktype.codeusage', {
                url: '/codeusage',
                template: '<codeusage></codeusage>'
            });
    })
    .directive('codeusage', codeUsageComponent)
    .factory('codeUsageService', codeUsageService.factory);

export default codeUsage;