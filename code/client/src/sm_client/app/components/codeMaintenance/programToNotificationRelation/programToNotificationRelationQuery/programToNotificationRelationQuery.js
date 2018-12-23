// LINT_TAG 5A4EB1E5FF0BE5C98AE1648E2B18B98AB758D01EDD876D3864877DF6EEAE986F
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import programToNotificationRelationQueryComponent from './programToNotificationRelationQuery.component';
import programToNotificationRelationQueryService from './programToNotificationRelationQuery.svc';
import ProgramFindForm from '../../../common/programFindForm/programFindForm';

let ProgramToNotificationRelationQuery = angular.module( 'programtonotificationrelationquery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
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
