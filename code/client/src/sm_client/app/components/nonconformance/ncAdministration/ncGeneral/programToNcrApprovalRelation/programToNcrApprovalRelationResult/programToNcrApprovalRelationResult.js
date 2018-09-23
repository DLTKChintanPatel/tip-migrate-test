// LINT_TAG 986BC87C044E96B978B17EFBCA83613589DBD67CBBC6804FD0C0EC4C97165FD8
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