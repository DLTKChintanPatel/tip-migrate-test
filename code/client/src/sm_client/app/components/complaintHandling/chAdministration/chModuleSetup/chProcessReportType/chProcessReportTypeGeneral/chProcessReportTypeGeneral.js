// LINT_TAG 89408C0D0AE084E8BEAFF317114F7646B9AC7564E36D3E9E2D0D20A5D01E162A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import chProcessReportTypeGeneralComponent from './chProcessReportTypeGeneral.component';
import chProcessReportTypeGeneralService from './chProcessReportTypeGeneral.svc';

let chProcessReportTypeGeneral = angular.module('chProcessReportTypeGeneral', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chprocessreporttype.chprocessreporttypegeneral', {
                url: '/chprocessreporttypegeneral',
                template: '<chprocessreporttypegeneral></chprocessreporttypegeneral>'
            });
    })
    .directive('chprocessreporttypegeneral', chProcessReportTypeGeneralComponent)
    .factory('chProcessReportTypeGeneralService', chProcessReportTypeGeneralService.factory);

export default chProcessReportTypeGeneral;