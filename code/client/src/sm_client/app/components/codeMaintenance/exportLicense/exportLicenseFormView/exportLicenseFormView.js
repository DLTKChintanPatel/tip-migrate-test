// LINT_TAG 14319418E3B3B9BE5ED0AEA17718CAA510D181B361DE0948CD94B0617D3D9A61
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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