// LINT_TAG C46A49E25E5A20340DCB2182898C1A9309760D7317B6BF2CC9530C7C82423849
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
                "url":      '/taskplantemplate',
                "template": '<dmtypecategoryrelation></dmtypecategoryrelation>'
            } );
    })
    .directive( 'dmtypecategoryrelation', dmTypeCategoryComponent )
    .factory( 'dmtypecategoryrelationService', dmTypeCategoryService.factory );
export default dmTypeCategoryRelation;