// LINT_TAG AAACBA11477FC0B92FF807F3D32A7B68F60B2AD2CEFE863A9942B39117F7178F
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmTypeCategoryComponent from './dmTypeCategoryRelation.component';
import dmTypeCategoryService from './dmTypeCategoryRelation.svc';
import  openDMCategoryFindForm  from '../../../common/dmCategoryFindForm/dmCategoryFindForm';

let dmTypeCategoryRelation = angular.module( 'dmtypecategoryrelation', [
    'ui.router',
    'ui.bootstrap', openDMCategoryFindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.dmtype.dmtypecategoryrelation', {
                //"abstract": true,
                "url":      '/dmtypecategoryrelation',
                "template": '<dmtypecategoryrelation></dmtypecategoryrelation>'
            } );
    })
    .directive( 'dmtypecategoryrelation', dmTypeCategoryComponent )
    .factory( 'dmtypecategoryrelationService', dmTypeCategoryService.factory );
export default dmTypeCategoryRelation;