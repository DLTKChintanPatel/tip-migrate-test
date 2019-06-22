// LINT_TAG 8E5996836D45A4AA7BE2AC8AAA868EC9901132A990390B05803075B724E75F3
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import programToNotificationRelationListComponent from './programToNotificationRelationList.component';
import programToNotificationRelationListService from './programToNotificationRelationList.svc';

let programtonotificationrelationlist = angular.module( 'programtonotificationrelationlist', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.programtonotificationrelation.programtonotificationrelationlist', {
                //"abstract": true,
                "url":      '/programtonotificationrelationlist',
                "template": '<programtonotificationrelationlist></programtonotificationrelationlist>'
            } );
    } )
    .directive( 'programtonotificationrelationlist', programToNotificationRelationListComponent )
    .factory( 'programToNotificationRelationListService', programToNotificationRelationListService.factory );
export default programtonotificationrelationlist;