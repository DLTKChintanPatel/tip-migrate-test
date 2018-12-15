'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import procedureToCommonRelationQueryComponent from './procedureToCommonRelationQuery.component';
import TipqaUi from '../../../common/tipqaUi/tipqaUi';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';

let ProcedureToCommonRelationQuery = angular.module( 'proceduretocommonrelationquery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.proceduretocommonrelation.proceduretocommonrelationquery', {
                "url":      '/proceduretocommonrelationquery',
                "template": '<proceduretocommonrelationquery></proceduretocommonrelationquery>',
                params: {
                    accessType : null, 
                },
            } );
    } )
    .directive('proceduretocommonrelationquery', procedureToCommonRelationQueryComponent)

export default ProcedureToCommonRelationQuery;