// LINT_TAG 28B0F1A724A979CE209EF629F59B1E3EA4E7FE093550C0DDED2B08E051583595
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