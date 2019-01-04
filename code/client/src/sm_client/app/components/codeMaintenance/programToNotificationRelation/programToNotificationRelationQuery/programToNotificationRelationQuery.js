// LINT_TAG D22201194C158914F359C0EB4697DA7E95C903922DBE645A95A73813384867BD
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import programToNotificationRelationQueryComponent from './programToNotificationRelationQuery.component';
import programToNotificationRelationQueryService from './programToNotificationRelationQuery.svc';
import ProgramFindForm from '../../../common/programFindForm/programFindForm';

let programtonotificationrelationquery = angular.module( 'programtonotificationrelationquery', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.programtonotificationrelation.programtonotificationrelationquery', {
                //"abstract": true,
                "url":      '/programtonotificationrelationquery',
                "template": '<programtonotificationrelationquery></programtonotificationrelationquery>'
            } );
    } )
    .directive( 'programtonotificationrelationquery', programToNotificationRelationQueryComponent )
    .factory( 'programToNotificationRelationQueryService', programToNotificationRelationQueryService.factory );
export default programtonotificationrelationquery;