// LINT_TAG 3ADFCFDA4D2634BA6970B6C75FB101EBF364BB06668CD84D39734B02247051BB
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