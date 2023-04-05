// LINT_TAG 9A322B617FD7CD4E1FE3C0739F8F30EC8BBA240306DB6A3AD1EA0A9D5ABF3676
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import tcListComponent from './tcList.component';
import tcListService from './tcList.svc';
import queryBuilder from "../../common/queryBuilder/queryBuilder";
import partNumberFindForm  from '../../common/partNumberFindForm/partNumberFindForm';

let tcList = angular.module( 'tcList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', queryBuilder.name, partNumberFindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.traceableconfiguration.tclist', {
                "url":      '/tclist',
                "template": '<tclist></tclist>',
                "params":   {
                    "accessType": null,
                },
            } );
    } )
    .directive( 'tclist', tcListComponent )
    .factory( 'tcListService', tcListService.factory );

export default tcList;