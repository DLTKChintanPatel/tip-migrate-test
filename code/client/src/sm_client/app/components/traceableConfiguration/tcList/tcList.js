// LINT_TAG CD132957C4D1BC5471DC034DDB569B81F4CEDAE9601AA9AFFB6D4F184EB06F72
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../grid/grid';
import tcListComponent from './tcList.component';
import tcListService from './tcList.svc';
import queryBuilder from "../../common/queryBuilder/queryBuilder";

let tcList = angular.module( 'tcList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', queryBuilder.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.traceableconfiguration.tclist', {
                "url":      '/tclist',
                "template": '<tclist></tclist>',
                params: {
                    accessType : null, 
                },
            } );
    } )
    .directive( 'tclist', tcListComponent )
    .factory( 'tcListService', tcListService.factory );

export default tcList;