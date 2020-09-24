// LINT_TAG D52FAE11AB3A38F5AD73A80338ED653C7255172E569DF95970B3E25EC5CD4A75
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import apqTypeRelProcessReportComponent from './apqTypeRelProcessReport.component';
import apqTypeRelProcessReportService from './apqTypeRelProcessReport.svc';
import locationFindFormModule from '../../../../../../common/locationFindForm/locationFindForm';
import reassigneeFindFormModule from '../../../../../../common/reassigneeFindForm/reassigneeFindForm';

let apqTypeRelProcessReport = angular.module('apqTypeRelProcessReport', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    locationFindFormModule.name,
    reassigneeFindFormModule.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.apqtype.apqtyperelations.apqtyperelprocessreport', {
                "url":      '/apqtyperelProcessreport',
                "template": '<apqtyperelprocessreport></apqtyperelprocessreport>'
            });
    })
    .directive('apqtyperelprocessreport', apqTypeRelProcessReportComponent)
    .factory('apqTypeRelProcessReportService', apqTypeRelProcessReportService.factory);

export default apqTypeRelProcessReport;
