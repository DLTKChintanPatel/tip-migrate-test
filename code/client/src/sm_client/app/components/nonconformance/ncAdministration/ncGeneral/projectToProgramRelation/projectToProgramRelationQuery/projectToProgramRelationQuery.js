// LINT_TAG 3958726D89415B15B36E0972C998A9CD8B019A3ADD2A56302363C6F2B168B94E
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import projectToProgramRelationQueryComponent from './projectToProgramRelationQuery.component';
import projectToProgramRelationQueryService from './projectToProgramRelationQuery.svc';
import ProjectFindForm from '../../../../../common/projectFindForm/projectFindForm';

let projecttoprogramrelationquery = angular.module( 'projecttoprogramrelationquery', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.projecttoprogramrelation.projecttoprogramrelationquery', {
                //"abstract": true,
                "url":      '/projecttoprogramrelationquery',
                "template": '<projecttoprogramrelationquery></projecttoprogramrelationquery>'
            } );
    } )
    .directive( 'projecttoprogramrelationquery', projectToProgramRelationQueryComponent )
    .factory( 'projectToProgramRelationQueryService', projectToProgramRelationQueryService.factory );
export default projecttoprogramrelationquery;