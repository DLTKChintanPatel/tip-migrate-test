// LINT_TAG 905C4E4CE653BD78AD5E17E91B59F0E028A3FEE4EF3340E20B8B46977767024
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import programToNotificationRelationComponent from './programToNotificationRelation.component';
import programToNotificationRelationService from './programToNotificationRelation.svc';
import programToNotificationRelationDomain from './programToNotificationRelation.domain';
import TipqaUi from '../../common/tipqaUi/tipqaUi';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import programToNotificationRelationQuery from './programToNotificationRelationQuery/programToNotificationRelationQuery';
import programToNotificationRelationList from './programToNotificationRelationList/programToNotificationRelationList';
import programToNotificationRelationDetail from './programToNotificationRelationDetail/programToNotificationRelationDetail';
import programToNotificationRelationReview from './programToNotificationRelationReview/programToNotificationRelationReview';

let ProgramToNotificationRelation= angular.module( 'app.programtonotificationrelation', [
    'ui.router',
    'dx',
    'ngSanitize',
    'app.common',
    'grid',
    programToNotificationRelationQuery.name,
    programToNotificationRelationList.name,
    programToNotificationRelationDetail.name,
    programToNotificationRelationReview.name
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
    .factory( 'programToNotificationRelationService', programToNotificationRelationService.factory );

export default ProgramToNotificationRelation;