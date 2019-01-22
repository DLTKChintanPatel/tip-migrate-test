// LINT_TAG CD1AA34CC2D56A52C9F772BB83C600C984987F3D2BE31AAE93116C5F895B41CC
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