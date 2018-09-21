// LINT_TAG 8D818DC8C7521D70F87180089021F3059A9B25FA9E633FC12D7FA166FA13FDEF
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