// LINT_TAG 813EA4C3B671523711A4DF6413B877F7203C1A83119B5B523FC880F261E7C723
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import supplierCategoryUiConfigGeneral from './supplierCategoryUiConfigGeneral/supplierCategoryUiConfigGeneral';
import supplierCategoryUiConfigAddress from './supplierCategoryUiConfigAddress/supplierCategoryUiConfigAddress';
import supplierCategoryUiConfigReportSetup from './supplierCategoryUiConfigReportSetup/supplierCategoryUiConfigReportSetup';
import supplierCategoryUiConfigSurveyResults from './supplierCategoryUiCongifSurveyResults/supplierCategoryUiCongifSurveyResults';
import supplierCategoryUiConfigCurrentRating from './supplierCategoryUiConfigCurrentRating/supplierCategoryUiConfigCurrentRating';

import template from './supplierCategoryUiConfig.html-modified.js';
import controller from './supplierCategoryUiConfig.controller';
// import controller from '../supplierCategory.controller';
import languageOptions from "../../common/languageOptions/languageOptions";

let supplierCategoryUiConfigComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let suppliercategoryuiconfig = angular.module( 'suppliercategoryuiconfig', [
    'ui.router',
    'ui.bootstrap',
    supplierCategoryUiConfigGeneral.name,
    supplierCategoryUiConfigAddress.name,
    supplierCategoryUiConfigReportSetup.name,
    supplierCategoryUiConfigSurveyResults.name,
    supplierCategoryUiConfigCurrentRating.name,
    languageOptions.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );
        $stateProvider
            .state( 'app.suppliercategory.suppliercategoryuiconfig', {
                "abstract": true,
                "url":      '/suppliercategory/suppliercategoryuiconfig',
                "template": '<suppliercategoryuiconfig></suppliercategoryuiconfig>'
            } );
    } )
    .directive( 'suppliercategoryuiconfig', supplierCategoryUiConfigComponent );
export default suppliercategoryuiconfig;
