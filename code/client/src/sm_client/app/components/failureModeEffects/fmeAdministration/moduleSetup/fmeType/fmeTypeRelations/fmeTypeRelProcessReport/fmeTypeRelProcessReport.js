// LINT_TAG 30AF0999CBE1D695AB18D80A2A0768C45B38F369B9AC6EBF823AC282F7ECCF69
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import fmeTypeRelProcessReportComponent from './fmeTypeRelProcessReport.component';
import fmeTypeRelProcessReportService from './fmeTypeRelProcessReport.svc';
import locationFindFormModule from '../../../../../../common/locationFindForm/locationFindForm';
import reassigneeFindFormModule from '../../../../../../common/reassigneeFindForm/reassigneeFindForm';

let fmeTypeRelProcessReport = angular.module('fmeTypeRelProcessReport', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    locationFindFormModule.name,
    reassigneeFindFormModule.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.fmetype.fmetyperelations.fmetyperelprocessreport', {
                "url":      '/fmetyperelprocessreport',
                "template": '<fmetyperelprocessreport></fmetyperelprocessreport>'
            });
    })
    .directive('fmetyperelprocessreport', fmeTypeRelProcessReportComponent)
    .factory('fmeTypeRelProcessReportService', fmeTypeRelProcessReportService.factory);

export default fmeTypeRelProcessReport;
