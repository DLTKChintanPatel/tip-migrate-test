// LINT_TAG 8E5996836D45A4AA7BE2AC8AAA868EC9901132A990390B05803075B724E75F3
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import procedureToCommonRelationListComponent from './procedureToCommonRelationList.component';
import procedureToCommonRelationListService from './procedureToCommonRelationList.svc';

let proceduretocommonrelationlist = angular.module( 'proceduretocommonrelationlist', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.proceduretocommonrelation.proceduretocommonrelationlist', {
                //"abstract": true,
                "url":      '/proceduretocommonrelationlist',
                "template": '<proceduretocommonrelationlist></proceduretocommonrelationlist>'
            } );
    } )
    .directive( 'proceduretocommonrelationlist', procedureToCommonRelationListComponent )
    .factory( 'procedureToCommonRelationListService', procedureToCommonRelationListService.factory );
export default proceduretocommonrelationlist;