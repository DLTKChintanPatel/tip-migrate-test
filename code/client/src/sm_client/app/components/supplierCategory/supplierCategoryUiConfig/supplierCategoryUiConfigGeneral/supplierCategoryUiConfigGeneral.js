// LINT_TAG 6E8DE891E8C9A45FC3FC3CE250658BDFAEEA7035CA4D07F3BBA30F812F9742AB
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import smGeneralService from '../../../supplierMaster/smGeneral/smGeneral.svc';
import controller from '../../../supplierMaster/smGeneral/smGeneral.controller';
import template from '../../../supplierMaster/smGeneral/smGeneral.html-modified.js';

let supplierCategoryUiConfigGeneralComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let suppliercategoryuiconfiggeneral = angular.module( 'suppliercategoryuiconfiggeneral', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.suppliercategory.suppliercategoryuiconfig.general', {
                "url":      '/general',
                "template": '<suppliercategoryuiconfiggeneral></suppliercategoryuiconfiggeneral>'
            } );
    } )
    .directive( 'suppliercategoryuiconfiggeneral', supplierCategoryUiConfigGeneralComponent )
    .factory( 'smGeneralService', smGeneralService.factory );
export default suppliercategoryuiconfiggeneral;