// LINT_TAG 85313A04BB557428FCC22523BE15BBEE0880DC730D40D530A8795F718D26F631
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