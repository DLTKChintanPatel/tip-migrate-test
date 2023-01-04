'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import tcMassDataEntryService from '../../../traceableConfiguration/tcMassDataEntry/tcMassDataEntry.svc';
// import sfeTcManageIndentureConfig from '../sfeTcManageIndenture/sfeTcManageIndentureConfig/sfeTcManageIndentureConfig'

import template from '../../../traceableConfiguration/tcMassDataEntry/tcMassDataEntry.html-modified.js';
import controller from '../../../traceableConfiguration/tcMassDataEntry/tcMassDataEntry.controller';

let tcMassDataEntryComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let tcMassDataEntry = angular.module( 'sfeTcMassDataEntry', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    // , sfeTcManageIndentureConfig.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.shopfloorexecution.sfetraceableconfiguration.sfetcmassdataentry', {
                "url":      '/sfetcmassdataentry',
                "template": '<sfetcmassdataentry></sfetcmassdataentry>'
            } );
    } )
    .directive( 'sfetcmassdataentry', tcMassDataEntryComponent )
    .factory( 'tcMassDataEntryService', tcMassDataEntryService.factory );

export default tcMassDataEntry;