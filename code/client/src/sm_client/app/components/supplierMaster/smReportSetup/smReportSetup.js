// LINT_TAG F9B9C86378754D3DB9911FB210A06EA6B9BC374C64124F20CA1456EA8A793716
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import smReportSetupComponent from './smReportSetup.component';
import smReportSetupService from './smReportSetup.svc';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaui/tipqaUi';
import loginIdFindForm from '../../common/loginIdFindForm/loginIdFindForm';

let smReportSetup = angular.module('smreportsetup', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', loginIdFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.suppliermaster.smreportsetup', {
                "url":      '/smreportsetup',
                "template": '<smreportsetup></smreportsetup>',
                "params":   {
                    "smType": null   //Used on create of new CA
                },
            });
    })
    .directive('smreportsetup', smReportSetupComponent)
    .factory('smReportSetupService', smReportSetupService.factory);

export default smReportSetup;