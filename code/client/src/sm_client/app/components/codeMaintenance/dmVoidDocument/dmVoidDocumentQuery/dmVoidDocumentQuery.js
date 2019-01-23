// LINT_TAG 51CB64F0C4E216DCF21ABFD4BB0EE2A26C147FC2D82665CD8CD3EF3EB4B354AF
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