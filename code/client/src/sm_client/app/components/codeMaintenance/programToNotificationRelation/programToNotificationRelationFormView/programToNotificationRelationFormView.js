// LINT_TAG 2429C84CE523A8DB0552EA80C58EF9B0F6DBDBACC5DFDE1F45E88D62F909B9A4
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import programToNotificationRelationFormViewComponent from './programToNotificationRelationFormView.component';
import programToNotificationRelationFormViewService from './programToNotificationRelationFormView.svc';
import Loginidfindform from '../../../common/loginIdFindForm/loginIdFindForm';

let programtonotificationrelationformview = angular.module( 'programtonotificationrelationformview', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.programtonotificationrelation.programtonotificationrelationformview', {
                //"abstract": true,
                "url":      '/programtonotificationrelationformview',
                "template": '<programtonotificationrelationformview></programtonotificationrelationformview>'
            } );
    } )
    .directive( 'programtonotificationrelationformview', programToNotificationRelationFormViewComponent )
    .factory( 'programToNotificationRelationFormViewService', programToNotificationRelationFormViewService.factory );
export default programtonotificationrelationformview;