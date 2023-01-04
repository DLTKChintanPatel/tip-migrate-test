// LINT_TAG BCD9360E216A0D5AA247522CEC5D25509536FB739858E81DECC2E2BFF2EE5C9F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import chTypeRelProcessReportTypeComponent from './chTypeRelProcessReportType.component';
import chTypeRelProcessReportTypeService from './chTypeRelProcessReportType.svc';

let chTypeRelProcessReportType = angular.module('chTypeRelProcessReportType', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chtype.chtyperelations.chtyperelprocessreporttype', {
                url: '/chtyperelprocessreporttype',
                template: '<chtyperelprocessreporttype></chtyperelprocessreporttype>'
            });
    })
    .directive('chtyperelprocessreporttype', chTypeRelProcessReportTypeComponent)
    .factory('chTypeRelProcessReportTypeService', chTypeRelProcessReportTypeService.factory);

export default chTypeRelProcessReportType;
