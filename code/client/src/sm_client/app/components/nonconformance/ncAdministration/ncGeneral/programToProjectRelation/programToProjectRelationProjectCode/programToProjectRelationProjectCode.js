// LINT_TAG 27EBA7E5123D35C2F0677F8BC02F0F51913CBE3AFEBFEB04FB22EF1F22B724A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import programToProjectRelationProjectCodeComponent from './programToProjectRelationProjectCode.component';
import programToProjectRelationProjectCodeService from './programToProjectRelationProjectCode.svc';
import ProjectFindForm from '../../../../../common/projectFindForm/projectFindForm';

let programtoprojectrelationprojectcode = angular.module( 'programtoprojectrelationprojectcode', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.programtoprojectrelation.programtoprojectrelationprojectcode', {
                //"abstract": true,
                "url":      '/programtoprojectrelationprojectcode',
                "template": '<programtoprojectrelationprojectcode></programtoprojectrelationprojectcode>'
            } );
    } )
    .directive( 'programtoprojectrelationprojectcode', programToProjectRelationProjectCodeComponent )
    .factory( 'programToProjectRelationProjectCodeService', programToProjectRelationProjectCodeService.factory );
export default programtoprojectrelationprojectcode;