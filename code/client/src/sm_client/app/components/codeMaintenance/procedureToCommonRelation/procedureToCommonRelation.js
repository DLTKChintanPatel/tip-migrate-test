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
import procedureToCommonRelationComponent from './procedureToCommonRelation.component';
import procedureToCommonRelationService from './procedureToCommonRelation.svc';
import procedureToCommonRelationDomain from './procedureToCommonRelation.domain';
import TipqaUi from '../../common/tipqaUi/tipqaUi';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import procedureToCommonRelationQuery from './procedureToCommonRelationQuery/procedureToCommonRelationQuery';
import procedureToCommonRelationList from './procedureToCommonRelationList/procedureToCommonRelationList';
import procedureToCommonRelationDetail from './procedureToCommonRelationDetail/procedureToCommonRelationDetail';
import procedureToCommonRelationReview from './procedureToCommonRelationReview/procedureToCommonRelationReview';

let ProcedureToCommonRelation = angular.module( 'app.proceduretocommonrelation', [
    'ui.router',
    'dx',
    'ngSanitize',
    'app.common',
    'grid',
    procedureToCommonRelationQuery.name,
    procedureToCommonRelationList.name,
    procedureToCommonRelationDetail.name,
    procedureToCommonRelationReview.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.proceduretocommonrelation', {
                "abstract": true,
                "url":      '/proceduretocommonrelation',
                "template": '<proceduretocommonrelation></proceduretocommonrelation>'
            } );
    } )
    .directive( 'proceduretocommonrelation', procedureToCommonRelationComponent )
    .factory( 'proceduretocommonrelationdomain', procedureToCommonRelationDomain.factory )
    .factory( 'procedureToCommonRelationService', procedureToCommonRelationService.factory );

export default ProcedureToCommonRelation;