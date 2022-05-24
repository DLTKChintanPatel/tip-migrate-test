// LINT_TAG 5244802F405CD067B0EAFC01FAA95DD965111C1610EEED011D56C1A24258244
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import cmTypeRelProcessReportComponent from './cmTypeRelProcessReport.component';
import cmTypeRelProcessReportService from './cmTypeRelProcessReport.svc';
import locationFindFormModule from '../../../../../../common/locationFindForm/locationFindForm';
import reassigneeFindFormModule from '../../../../../../common/reassigneeFindForm/reassigneeFindForm';

let cmTypeRelProcessReport = angular.module('cmTypeRelProcessReport', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    locationFindFormModule.name,
    reassigneeFindFormModule.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.cmtype.cmtyperelations.cmtyperelprocessreport', {
                "url":      '/cmtyperelprocessreport',
                "template": '<cmtyperelprocessreport></cmtyperelprocessreport>'
            });
    })
    .directive('cmtyperelprocessreport', cmTypeRelProcessReportComponent)
    .factory('cmTypeRelProcessReportService', cmTypeRelProcessReportService.factory);

export default cmTypeRelProcessReport;
