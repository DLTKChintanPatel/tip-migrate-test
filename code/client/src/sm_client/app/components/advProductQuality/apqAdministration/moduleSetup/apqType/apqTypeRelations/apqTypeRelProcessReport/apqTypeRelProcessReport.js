// LINT_TAG 68E636A6EB0915E0C81A516CD16AF034E23224858B60703D6782B54CD4353D9C
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
                "url":      '/apqtyperelprocessreport',
                "template": '<apqtyperelprocessreport></apqtyperelprocessreport>'
            });
    })
    .directive('apqtyperelprocessreport', apqTypeRelProcessReportComponent)
    .factory('apqTypeRelProcessReportService', apqTypeRelProcessReportService.factory);

export default apqTypeRelProcessReport;
