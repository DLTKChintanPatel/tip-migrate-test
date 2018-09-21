// LINT_TAG ADFF470660607C7739D97E6CFC6D2293DF92F06262A65E2B380046FCEB84C3FB
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import programToNcrApprovalRelationResultComponent from './programToNcrApprovalRelationResult.component';
import programToNcrApprovalRelationResultService from './programToNcrApprovalRelationResult.svc';
import Loginidfindform from '../../../../../common/loginidfindform/loginidfindform';

let programtoncrapprovalrelationresult = angular.module( 'programtoncrapprovalrelationresult', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.programtoncrapprovalrelation.programtoncrapprovalrelationresult', {
                //"abstract": true,
                "url":      '/programtoncrapprovalrelationresult',
                "template": '<programtoncrapprovalrelationresult></programtoncrapprovalrelationresult>'
            } );
    } )
    .directive( 'programtoncrapprovalrelationresult', programToNcrApprovalRelationResultComponent )
    .factory( 'programToNcrApprovalRelationResultService', programToNcrApprovalRelationResultService.factory );
export default programtoncrapprovalrelationresult;