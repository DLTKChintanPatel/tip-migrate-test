// LINT_TAG EF34C074314157B2629617C554B11B9700D21519EEADA2218FAD07A1B5594DDC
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