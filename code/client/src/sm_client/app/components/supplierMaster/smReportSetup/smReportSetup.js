// LINT_TAG F70BF58EABD2B1E2888475FCA6202B22B91E501018B8CF66D534DF3925FC8949
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import smReportSetupComponent from './smReportSetup.component';
import smReportSetupService from './smReportSetup.svc';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaUi/tipqaUi';
import loginIdFindForm from '../../common/loginIdFindForm/loginIdFindForm';

let smReportSetup = angular.module('smReportSetup', [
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