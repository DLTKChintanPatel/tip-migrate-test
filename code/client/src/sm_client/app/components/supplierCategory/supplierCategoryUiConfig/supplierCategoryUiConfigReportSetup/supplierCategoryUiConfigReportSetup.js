// LINT_TAG AF3A17E7BDA287E283871B3B4EA555A54010A40003233A813EA27055057BDCF0
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import smReportSetupService from '../../../supplierMaster/smReportSetup/smReportSetup.svc';
import controller from '../../../supplierMaster/smReportSetup/smReportSetup.controller';
import template from '../../../supplierMaster/smReportSetup/smReportSetup.html-modified.js';

let supplierCategoryUiConfigReportSetupComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let suppliercategoryuiconfigreportsetup = angular.module( 'suppliercategoryuiconfigreportsetup', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.suppliercategory.suppliercategoryuiconfig.reportsetup', {
                "url":      '/reportsetup',
                "template": '<suppliercategoryuiconfigreportsetup></suppliercategoryuiconfigreportsetup>'
            } );
    } )
    .directive( 'suppliercategoryuiconfigreportsetup', supplierCategoryUiConfigReportSetupComponent )
    .factory( 'smReportSetupService', smReportSetupService.factory );
export default suppliercategoryuiconfigreportsetup;