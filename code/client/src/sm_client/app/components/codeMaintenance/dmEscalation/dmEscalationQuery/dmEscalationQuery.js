// LINT_TAG 31F0056C79BE37457796909A48CF74FABE88477433AB4DE226355DE8E6A483CF
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmEscalationQueryComponent from './dmEscalationQuery.component';
import dmEscalationQueryService from './dmEscalationQuery.svc';
import openDepartmentFindForm from '../../../common/departmentFindForm/departmentFindForm';
import dmTypeFindForm from '../../../common/dmTypeFindForm/dmTypeFindForm';
import  dmNumberFindForm  from '../../../common/dmNumberFindForm/dmNumberFindForm';
let dmescalationquery = angular.module( 'dmescalationquery', [
    'ui.router',
    'ui.bootstrap', openDepartmentFindForm.name, dmTypeFindForm.name, dmNumberFindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.dmescalation.dmescalationquery', {
                //"abstract": true,
                "url":      '/dmescalationquery',
                "template": '<dmescalationquery></dmescalationquery>'
            } );
    } )
    .directive( 'dmescalationquery', dmEscalationQueryComponent )
    .factory( 'dmEscalationQueryService', dmEscalationQueryService.factory );
export default dmescalationquery;