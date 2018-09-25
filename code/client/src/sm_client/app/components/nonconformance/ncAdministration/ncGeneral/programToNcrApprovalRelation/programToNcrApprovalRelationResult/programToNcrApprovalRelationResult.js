// LINT_TAG BD82718777749E01DA3EF09C5A70E7B5327E9A3010587B3E28F9539B0E72AC56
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