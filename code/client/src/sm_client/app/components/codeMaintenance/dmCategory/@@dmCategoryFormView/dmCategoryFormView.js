// LINT_TAG 18749B00C10B8A10E32A7F515A0BEAD805E052AB64DCD66B704590359CF9725C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmCategoryFormViewComponent from './dmCategoryFormView.component';
import dmCategoryFormViewService from './dmCategoryFormView.svc';
//import dmCategoryFindForm from '../../../../common/ncTaskCodeFindForm/ncTaskCodeFindForm';

let dmcategoryformview = angular.module( 'dmcategoryformview', [
    'ui.router',
    'ui.bootstrap','nctaskcodefindform'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.dmcategory.dmcategoryformview', {
                //"abstract": true,
                "url":      '/dmcategoryformview',
                "template": '<dmcategoryformview></dmcategoryformview>'
            } );
    } )
    .directive( 'dmcategoryformview', dmCategoryFormViewComponent )
    .factory( 'dmCategoryFormViewService', dmCategoryFormViewService.factory );
export default dmcategoryformview;
