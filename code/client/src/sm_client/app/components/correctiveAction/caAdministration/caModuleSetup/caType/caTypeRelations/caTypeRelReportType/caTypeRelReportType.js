'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import caTypeRelReportTypeComponent from './caTypeRelReportType.component';
import caTypeRelReportTypeService from './caTypeRelReportType.svc';
import locationFindFormModule from '../../../../../../common/locationFindForm/locationFindForm';
import reassigneeFindFormModule from '../../../../../../common/reassigneeFindForm/reassigneeFindForm';

let caTypeRelReportType = angular.module('caTypeRelReportType', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    locationFindFormModule.name,
    reassigneeFindFormModule.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.catype.catyperelations.catyperelreporttype', {
                "url":      '/catyperelreporttype',
                "template": '<catyperelreporttype></catyperelreporttype>'
            });
    })
    .directive('catyperelreporttype', caTypeRelReportTypeComponent)
    .factory('caTypeRelReportTypeService', caTypeRelReportTypeService.factory);

export default caTypeRelReportType;
