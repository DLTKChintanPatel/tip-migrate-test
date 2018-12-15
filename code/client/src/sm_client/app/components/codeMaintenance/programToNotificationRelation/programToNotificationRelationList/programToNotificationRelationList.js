'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import programToNotificationRelationListComponent from './programToNotificationRelationList.component';
import TipqaUi from '../../../common/tipqaUi/tipqaUi';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';

let ProgramToNotificationRelationList = angular.module( 'programtonotificationrelationlist', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.programtonotificationrelation.programtonotificationrelationlist', {
                "url":      '/programtonotificationrelationlist',
                "template": '<programtonotificationrelationlist></programtonotificationrelationlist>'
            } );
    } )
    .directive('programtonotificationrelationlist', programToNotificationRelationListComponent);

export default ProgramToNotificationRelationList;