// LINT_TAG 5C75E196CD84254A5B06BB225F2E522D0680CCFF4A4301D1DED64FB2A17B459B
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import projectToNcrApprovalRelationResultComponent from './projectToNcrApprovalRelationResult.component';
import projectToNcrApprovalRelationResultService from './projectToNcrApprovalRelationResult.svc';
import Loginidfindform from '../../../../../common/loginIdFindForm/loginIdFindForm';

let projecttoncrapprovalrelationresult = angular.module( 'projecttoncrapprovalrelationresult', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.projecttoncrapprovalrelation.projecttoncrapprovalrelationresult', {
                //"abstract": true,
                "url":      '/projecttoncrapprovalrelationresult',
                "template": '<projecttoncrapprovalrelationresult></projecttoncrapprovalrelationresult>'
            } );
    } )
    .directive( 'projecttoncrapprovalrelationresult', projectToNcrApprovalRelationResultComponent )
    .factory( 'projectToNcrApprovalRelationResultService', projectToNcrApprovalRelationResultService.factory );
export default projecttoncrapprovalrelationresult;