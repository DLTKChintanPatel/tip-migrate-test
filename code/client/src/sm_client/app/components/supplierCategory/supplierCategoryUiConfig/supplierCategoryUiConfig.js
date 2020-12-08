// LINT_TAG A3164993E2D46336E0A7121D180C73ACBA6BD0C512915F9E260C9C41812241D7
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import supplierCategoryUiConfigGeneral from './supplierCategoryUiConfigGeneral/supplierCategoryUiConfigGeneral';
import supplierCategoryUiConfigAddress from './supplierCategoryUiConfigAddress/supplierCategoryUiConfigAddress';
// import supplierCategoryUiConfigReportSetup from './supplierCategoryUiConfigReportSetup/supplierCategoryUiConfigReportSetup';
import supplierCategoryUiConfigSurveyResults from './supplierCategoryUiCongifSurveyResults/supplierCategoryUiCongifSurveyResults';
// import supplierCategoryUiConfigCurrentRating from './supplierCategoryUiConfigCurrentRating/supplierCategoryUiConfigCurrentRating';

import template from './supplierCategoryUiConfig.html!text';
import controller from './supplierCategoryUiConfig.controller';
// import controller from '../supplierCategory.controller';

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
    // supplierCategoryUiConfigReportSetup.name,
    supplierCategoryUiConfigSurveyResults.name,
    // supplierCategoryUiConfigCurrentRating.name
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