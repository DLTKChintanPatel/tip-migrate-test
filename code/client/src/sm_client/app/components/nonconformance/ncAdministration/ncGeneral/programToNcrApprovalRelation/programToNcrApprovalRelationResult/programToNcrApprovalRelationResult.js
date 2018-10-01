// LINT_TAG 26EF65F1B9E260E0D87E370506691E1DEB40B3A5A02E515623CF2C10A555AD52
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