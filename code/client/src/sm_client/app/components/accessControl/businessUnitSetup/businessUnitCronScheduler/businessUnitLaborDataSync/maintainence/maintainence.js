// LINT_TAG 6A64B7B2B3FEC7462089EF174D236D1021BDE2E5004A6F94FBF782652ACF2796
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import maintainenceComponent from './maintainence.component';
import maintainenceService from './maintainence.svc';

let maintainence = angular.module( 'businessunitlabordatasyncmaintainence', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitlabordatasync.maintainence', {
                //"abstract": true,
                "url":      '/maintainence',
                "template": '<labordatasyncmaintainence></labordatasyncmaintainence>'
            } );
    } )
    .directive( 'labordatasyncmaintainence', maintainenceComponent )
    .factory( 'laborDataSyncMaintainenceService', maintainenceService.factory );
export default maintainence;