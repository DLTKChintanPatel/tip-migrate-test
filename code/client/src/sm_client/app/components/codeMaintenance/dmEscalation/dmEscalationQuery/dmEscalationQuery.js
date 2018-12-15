// LINT_TAG 1539F20B74EEEC10A2C02D0E88AEC72C8EF0C3B5F53D9B8EE66FD9B2CA5EFDE
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmEscalationQueryComponent from './dmEscalationQuery.component';
import dmEscalationQueryService from './dmEscalationQuery.svc';
import  openNcNumberFindForm  from '../../../common/nonconformanceFindForm/nonconformanceFindForm';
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