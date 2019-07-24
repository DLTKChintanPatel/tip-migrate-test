// LINT_TAG E5AFE389004D020708F7F02F142AE1326ECD5944B86515480B3FE346313ED3F0
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import exportLicenseFormViewComponent from './exportLicenseFormView.component';
import exportLicenseFormViewService from './exportLicenseFormView.svc';
import ExportClassificationFindForm from '../../../common/exportClassificationFindForm/exportClassificationFindForm';
import infoDrilldownForm from '../../../common/infoDrilldownForm/infoDrilldownForm';

let exportLicenseFormView = angular.module('exportLicenseFormView', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'infodrilldownform', ExportClassificationFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.exportlicense.exportlicenseformview', {
                "url":      '/exportlicenseformview',
                "template": '<exportlicenseformview></exportlicenseformview>'
            });
    })
    .directive('exportlicenseformview', exportLicenseFormViewComponent)
    .factory('exportLicenseFormViewService', exportLicenseFormViewService.factory);

export default exportLicenseFormView;