// LINT_TAG F1AF41324D3C4C1FB4B594F441050A472507960DAB3B736EFFA3706B2A7009F7
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import supplierCategoryUiConfigGeneral from './supplierCategoryUiConfigGeneral/supplierCategoryUiConfigGeneral';
import supplierCategoryUiConfigAddress from './supplierCategoryUiConfigAddress/supplierCategoryUiConfigAddress';
import supplierCategoryUiConfigSurveyResults from './supplierCategoryUiCongifSurveyResults/supplierCategoryUiCongifSurveyResults';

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
    supplierCategoryUiConfigSurveyResults.name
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