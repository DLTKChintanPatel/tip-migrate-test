// LINT_TAG 57D2A231683472C1DEA10042A977CF2F9032DE20B927D3200693FFC4B2339C7A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import programToNcrApprovalRelationResultComponent from './programToNcrApprovalRelationResult.component';
import programToNcrApprovalRelationResultService from './programToNcrApprovalRelationResult.svc';
import Loginidfindform from '../../../../../common/loginIdFindForm/loginIdFindForm';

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