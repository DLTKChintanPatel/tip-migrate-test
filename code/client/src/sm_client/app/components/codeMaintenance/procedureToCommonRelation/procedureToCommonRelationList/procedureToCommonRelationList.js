'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import procedureToCommonRelationListComponent from './procedureToCommonRelationList.component';
import TipqaUi from '../../../common/tipqaUi/tipqaUi';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';

let ProcedureToCommonRelationList = angular.module( 'proceduretocommonrelationlist', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.proceduretocommonrelation.proceduretocommonrelationlist', {
                "url":      '/proceduretocommonrelationlist',
                "template": '<proceduretocommonrelationlist></proceduretocommonrelationlist>'
            } );
    } )
    .directive('proceduretocommonrelationlist', procedureToCommonRelationListComponent);

export default ProcedureToCommonRelationList;