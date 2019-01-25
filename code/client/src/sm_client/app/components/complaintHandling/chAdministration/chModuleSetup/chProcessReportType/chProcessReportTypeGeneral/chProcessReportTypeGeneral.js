// LINT_TAG 7120DC072BD8CEA582A2E120D0D067FE06FD487346C7D3C28F282654A8B2E71C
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