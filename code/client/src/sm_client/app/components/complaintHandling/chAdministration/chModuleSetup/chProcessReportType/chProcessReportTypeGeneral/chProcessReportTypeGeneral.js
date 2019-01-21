// LINT_TAG 48AB4F5F66D6C80E5D7CE9BADF411BB289445833900137ED535258C9FA89D7BC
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