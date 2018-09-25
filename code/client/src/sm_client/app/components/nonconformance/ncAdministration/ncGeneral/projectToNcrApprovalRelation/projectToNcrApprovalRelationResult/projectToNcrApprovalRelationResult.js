// LINT_TAG 1CB0C55E7A7AE082170F0ED1EB082A9D201170130BCDF89E48CE11E2FAAE1FA0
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