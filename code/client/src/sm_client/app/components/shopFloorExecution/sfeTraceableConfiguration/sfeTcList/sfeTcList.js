// LINT_TAG A4D0778E4B8C84D554AA62D9C15AA4D6B77FB4B00705ED663025982B2C6981ED
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import tcListService from '../../../traceableConfiguration/tcList/tcList.svc';

import template from '../../../traceableConfiguration/tcList/tcList.html-modified.js';
import controller from '../../../traceableConfiguration/tcList/tcList.controller';

let tcListComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let tcList = angular.module( 'sfeTcList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.shopfloorexecution.sfetraceableconfiguration.sfetclist', {
                "url":    '/sfetclist',
                "params": {
                    "accessType": null
                },
                "template": '<sfetclist></sfetclist>'
            } );
    } )
    .directive( 'sfetclist', tcListComponent )
    .factory( 'sfeTcListService', tcListService.factory );

export default tcList;