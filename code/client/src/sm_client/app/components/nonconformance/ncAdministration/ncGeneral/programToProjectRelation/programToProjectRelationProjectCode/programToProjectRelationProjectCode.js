// LINT_TAG D207074F82C869A1C1B25D8789A8F489F330600BB2C7DD22FBD048918EBB36F4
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