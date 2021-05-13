'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import rskTypeRelReportTypeComponent from './rskTypeRelReportType.component';
import rskTypeRelReportTypeService from './rskTypeRelReportType.svc';
import locationFindFormModule from '../../../../../../common/locationFindForm/locationFindForm';
import reassigneeFindFormModule from '../../../../../../common/reassigneeFindForm/reassigneeFindForm';

let rskTypeRelReportType = angular.module('rskTypeRelReportType', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    locationFindFormModule.name,
    reassigneeFindFormModule.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rsktype.rsktyperelations.rsktyperelreporttype', {
                "url":      '/rsktyperelreporttype',
                "template": '<rsktyperelreporttype></rsktyperelreporttype>'
            });
    })
    .directive('rsktyperelreporttype', rskTypeRelReportTypeComponent)
    .factory('rskTypeRelReportTypeService', rskTypeRelReportTypeService.factory);

export default rskTypeRelReportType;
