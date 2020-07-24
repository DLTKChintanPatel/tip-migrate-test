// LINT_TAG 9EC45E1D3F15C9CB989A130BC68BF6FC7CD8F05DD85400FBDE932ADA84C483A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import supplierCategoryUiConfigGeneral from './supplierCategoryUiConfigGeneral/supplierCategoryUiConfigGeneral';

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
    supplierCategoryUiConfigGeneral.name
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