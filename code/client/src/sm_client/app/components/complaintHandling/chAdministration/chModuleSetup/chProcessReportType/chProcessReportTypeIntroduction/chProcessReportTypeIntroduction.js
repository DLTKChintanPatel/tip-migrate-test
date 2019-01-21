// LINT_TAG 4D90ECF2831FF17BE853023D3CCC356FDDFCE52C8FA89B1CC8F905CD37DE4B24
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import chProcessReportTypeIntroductionComponent from './chProcessReportTypeIntroduction.component';
import chProcessReportTypeIntroductionService from './chProcessReportTypeIntroduction.svc';

let chProcessReportTypeIntroduction = angular.module('chProcessReportTypeIntroduction', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chprocessreporttype.chprocessreporttypeintroduction', {
                url: '/chprocessreporttypeintroduction',
                template: '<chprocessreporttypeintroduction></chprocessreporttypeintroduction>'
            });
    })
    .directive('chprocessreporttypeintroduction', chProcessReportTypeIntroductionComponent)
    .factory('chProcessReportTypeIntroductionService', chProcessReportTypeIntroductionService.factory);

export default chProcessReportTypeIntroduction;