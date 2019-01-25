// LINT_TAG 3C67E3CE65815718C95E82860E0E2A2F289F8FD4AE1DFFF7A18E52B20E90A704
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