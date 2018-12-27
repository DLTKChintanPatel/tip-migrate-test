'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import programToNotificationRelationQueryComponent from './programToNotificationRelationQuery.component';
import TipqaUi from '../../../common/tipqaUi/tipqaUi';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';

let ProgramToNotificationRelationQuery = angular.module( 'programtonotificationrelationquery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.programtonotificationrelation.programtonotificationrelationquery', {
                "url":      '/programtonotificationrelationquery',
                "template": '<programtonotificationrelationquery></programtonotificationrelationquery>',
                params: {
                    accessType : null, 
                },
            } );
    } )
    .directive('programtonotificationrelationquery', programToNotificationRelationQueryComponent)

export default ProgramToNotificationRelationQuery;