// LINT_TAG D8069BEACA66E840FDBAF3C451097CF48C9209A9AECE1B69D40809946A16E2BD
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