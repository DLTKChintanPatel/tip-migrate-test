// LINT_TAG F265E4AACA7E9A65FE0A0EE2703FDAAA652A20974CAE6837CF5D2559B4EC45F6
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import maintainenceComponent from './maintainence.component';
import maintainenceService from './maintainence.svc';
import LoginIdFindForm  from '../../../../../common/loginIdFindForm/loginIdFindForm';

let maintainence = angular.module( 'businessunitlabordatasyncmaintainence', [
    'ui.router',
    'ui.bootstrap',
    LoginIdFindForm.name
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