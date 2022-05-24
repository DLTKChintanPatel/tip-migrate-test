// LINT_TAG 3060B979825DEA3D71817B7DC9B07D3698A237C661979A06E304F86AF52FB14F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import fmeProcessReportTypeGeneralComponent from './fmeProcessReportTypeGeneral.component';
import fmeProcessReportTypeGeneralService from './fmeProcessReportTypeGeneral.svc';

let fmeProcessReportTypeGeneral = angular.module('fmeProcessReportTypeGeneral', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.fmeprocessreporttype.fmeprocessreporttypegeneral', {
                "url":      '/fmeprocessreporttypegeneral',
                "template": '<fmeprocessreporttypegeneral></fmeprocessreporttypegeneral>'
            });
    })
    .directive('fmeprocessreporttypegeneral', fmeProcessReportTypeGeneralComponent)
    .factory('fmeProcessReportTypeGeneralService', fmeProcessReportTypeGeneralService.factory);

export default fmeProcessReportTypeGeneral;