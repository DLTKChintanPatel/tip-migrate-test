// LINT_TAG A203C845A88C82C4BE3E060200C3AA05BBDED9B6F3D63AF7F9886638BC13369
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import caProcessReportTypeGeneralComponent from './caProcessReportTypeGeneral.component';
import caProcessReportTypeGeneralService from './caProcessReportTypeGeneral.svc';

let caProcessReportTypeGeneral = angular.module('caProcessReportTypeGeneral', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.caprocessreporttype.caprocessreporttypegeneral', {
                url: '/caprocessreporttypegeneral',
                template: '<caprocessreporttypegeneral></caprocessreporttypegeneral>'
            });
    })
    .directive('caprocessreporttypegeneral', caProcessReportTypeGeneralComponent)
    .factory('caProcessReportTypeGeneralService', caProcessReportTypeGeneralService.factory);

export default caProcessReportTypeGeneral;