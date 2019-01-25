// LINT_TAG 439DB6B0122943435BA0E1E183E8AA104F15E8FA6E9F62B600BC97DE95A7A281
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmVoidDocumentQueryComponent from './dmVoidDocumentQuery.component';
import dmVoidDocumentQueryService from './dmVoidDocumentQuery.svc';
import  openNcNumberFindForm  from '../../../common/nonconformanceFindForm/nonconformanceFindForm';
import  openDMCategoryFindForm  from '../../../common/dmCategoryFindForm/dmCategoryFindForm';
import  dmNumberFindForm  from '../../../common/dmNumberFindForm/dmNumberFindForm';
import  openDepartmentFindForm from '../../../common/departmentFindForm/departmentFindForm';
let dmvoiddocumentquery = angular.module( 'dmvoiddocumentquery', [
    'ui.router',
    'ui.bootstrap', openDMCategoryFindForm.name, dmNumberFindForm.name, openDepartmentFindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.dmvoiddocument.dmvoiddocumentquery', {
                //"abstract": true,
                "url":      '/dmvoiddocumentquery',
                "template": '<dmvoiddocumentquery></dmvoiddocumentquery>'
            } );
    } )
    .directive( 'dmvoiddocumentquery', dmVoidDocumentQueryComponent )
    .factory( 'dmVoidDocumentQueryService', dmVoidDocumentQueryService.factory );
export default dmvoiddocumentquery;