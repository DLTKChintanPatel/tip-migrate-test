// LINT_TAG 9DA18BD5E37109DB3935FDE35DCCBC9455928E9D9090D5AA9EE04FCB1C5E698E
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