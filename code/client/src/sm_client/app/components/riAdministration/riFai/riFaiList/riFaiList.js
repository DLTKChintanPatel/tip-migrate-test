// LINT_TAG 1BF423036EDA1120529A391675BCF6D79E18922DA4A9A206826D87A5A41B437D
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

import riFaiListComponent from './riFaiList.component';
import riFaiListService from './riFaiList.svc';

let riFaiList = angular.module( 'rifailist', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.rifai.rifailist', {
                "url":      '/rifailist',
                "template": '<rifailist></rifailist>'
            } );
    } )
    .directive( 'rifailist', riFaiListComponent )
    .factory( 'riFaiListService', riFaiListService.factory );

export default riFaiList;