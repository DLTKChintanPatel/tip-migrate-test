// LINT_TAG 5D4DD0163060AA3F991E669FAD991EF1B8E0428AD74F2D971B8FE7A5C8C566A7
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import apqProcessReportTypeGeneralComponent from './apqProcessReportTypeGeneral.component';
import apqProcessReportTypeGeneralService from './apqProcessReportTypeGeneral.svc';

let apqProcessReportTypeGeneral = angular.module('apqProcessReportTypeGeneral', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.apqprocessreporttype.apqprocessreporttypegeneral', {
                url: '/apqprocessreporttypegeneral',
                template: '<apqprocessreporttypegeneral></apqprocessreporttypegeneral>'
            });
    })
    .directive('apqprocessreporttypegeneral', apqProcessReportTypeGeneralComponent)
    .factory('apqProcessReportTypeGeneralService', apqProcessReportTypeGeneralService.factory);

export default apqProcessReportTypeGeneral;