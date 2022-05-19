// LINT_TAG 8719A31A3A6B5E3DC4FDD6458820DA18BF90E7A2B19A2F93A6C785189BF379D4
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import smCurrentRatingService from '../../../supplierMaster/smCurrentRating/smCurrentRating.svc';
import controller from '../../../supplierMaster/smCurrentRating/smCurrentRating.controller';
import template from '../../../supplierMaster/smCurrentRating/smCurrentRating.html-modified.js';

let supplierCategoryUiConfigCurrentRatingComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let suppliercategoryuiconfigcurrentrating = angular.module( 'suppliercategoryuiconfigcurrentrating', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.suppliercategory.suppliercategoryuiconfig.currentrating', {
                "url":      '/currentrating',
                "template": '<suppliercategoryuiconfigcurrentrating></suppliercategoryuiconfigcurrentrating>'
            } );
    } )
    .directive( 'suppliercategoryuiconfigcurrentrating', supplierCategoryUiConfigCurrentRatingComponent )
    .factory( 'smCurrentRatingService', smCurrentRatingService.factory );
export default suppliercategoryuiconfigcurrentrating;