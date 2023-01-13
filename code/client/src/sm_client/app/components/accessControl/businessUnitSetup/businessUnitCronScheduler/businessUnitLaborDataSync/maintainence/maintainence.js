// LINT_TAG 6C845CCB331095FDB13334A5333F8F01D401C6BB280EB20B1AD7279E8B845564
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