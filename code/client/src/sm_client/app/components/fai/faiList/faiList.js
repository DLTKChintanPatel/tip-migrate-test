'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';

import faiListComponent from './faiList.component';
import faiListService from './faiList.svc';

let faiList = angular.module( 'failist', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.fai.failist', {
                "url":      '/failist',
                "template": '<failist></failist>'
            } );
    } )
    .directive( 'failist', faiListComponent )
    .factory( 'faiListService', faiListService.factory );

export default faiList;