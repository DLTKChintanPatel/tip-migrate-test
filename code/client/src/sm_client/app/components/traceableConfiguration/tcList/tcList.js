'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import tcListComponent from './tcList.component';
import tcListService from './tcList.svc';

let tcList = angular.module( 'tcList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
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