// LINT_TAG C6FDE48EF049DFCFF16436D064CBF48A34A93424B02395A93CDBD67BC9BB205A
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
