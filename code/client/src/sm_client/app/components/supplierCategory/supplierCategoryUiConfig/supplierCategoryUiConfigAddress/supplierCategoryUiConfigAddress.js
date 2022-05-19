// LINT_TAG CA2CC54289582DB50C9D82BED22672B6F3E12442B550717F2B2AFCE2DCC1236E
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import smAddressService from '../../../supplierMaster/smAddress/smAddress.svc';
import controller from '../../../supplierMaster/smAddress/smAddress.controller';
import template from '../../../supplierMaster/smAddress/smAddress.html-modified.js';

let supplierCategoryUiConfigAddressComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let suppliercategoryuiconfigaddress = angular.module( 'suppliercategoryuiconfigaddress', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.suppliercategory.suppliercategoryuiconfig.address', {
                "url":      '/address',
                "template": '<suppliercategoryuiconfigaddress></suppliercategoryuiconfigaddress>'
            } );
    } )
    .directive( 'suppliercategoryuiconfigaddress', supplierCategoryUiConfigAddressComponent )
    .factory( 'smAddressService', smAddressService.factory );
export default suppliercategoryuiconfigaddress;