// LINT_TAG 475ACA97604A638D0ED1C47295CAC2941B432B35EC0CB436BECF62569EB3EE0E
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