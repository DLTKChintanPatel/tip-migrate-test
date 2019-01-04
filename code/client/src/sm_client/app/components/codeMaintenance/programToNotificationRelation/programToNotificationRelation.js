// LINT_TAG DAD6EA3BDC285387A90BDFC667B7F2D28EF165CBB443C58F90477102FBD256DB
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import programToNotificationRelationComponent from './programToNotificationRelation.component.js';
import programToNotificationRelationDomain from './programToNotificationRelation.domain';
import programToNotificationRelationService from './programToNotificationRelation.svc';
import 'angular-ui-sortable';
import programToNotificationRelationQuery from './programToNotificationRelationQuery/programToNotificationRelationQuery';
import programToNotificationRelationList from './programToNotificationRelationList/programToNotificationRelationList';
import programToNotificationRelationFormView from './programToNotificationRelationFormView/programToNotificationRelationFormView';


let programToNotificationRelation = angular.module( 'app.programtonotificationrelation', [
    'ui.router',
    'ui.bootstrap',
    programToNotificationRelationList.name,
    programToNotificationRelationQuery.name,
    programToNotificationRelationFormView.name
    
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.programtonotificationrelation', {
                "abstract": true,
                "url":      '/programtonotificationrelation',
                "template": '<programtonotificationrelation></programtonotificationrelation>'
            } );
    } )
    .directive( 'programtonotificationrelation', programToNotificationRelationComponent )
    .factory( 'programtonotificationrelationdomain', programToNotificationRelationDomain.factory )
    .factory( 'programtonotificationrelationservice', programToNotificationRelationService.factory );
export default programToNotificationRelation;