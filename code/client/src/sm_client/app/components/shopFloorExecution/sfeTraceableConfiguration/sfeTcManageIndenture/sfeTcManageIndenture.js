// LINT_TAG DB1CD0BFF83BFDAC9477328373C20857C8761E3474500DC82624AF65F7585970
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import TreeList from '../../../treeList/treeList';
import tcManageIndentureService from '../../../traceableConfiguration/tcManageIndenture/tcManageIndenture.service';
import tcManageIndentureIp from './sfeTcManageIndentureIp/sfeTcManageIndentureIp';
import tcManageIndentureNc from './sfeTcManageIndentureNc/sfeTcManageIndentureNc';
import tcManageIndentureRi from './sfeTcManageIndentureRi/sfeTcManageIndentureRi';
import tcManageIndentureTi from './sfeTcManageIndentureTi/sfeTcManageIndentureTi';
import tcManageIndentureDm from './sfeTcManageIndentureDm/sfeTcManageIndentureDm';
import tcManageIndentureRouting from './sfeTcManageIndentureRouting/sfeTcManageIndentureRouting';
import tcManageIndentureConfig from './sfeTcManageIndentureConfig/sfeTcManageIndentureConfig';

import template from './sfeTcManageIndenture.html-modified.js';
import controller from '../../../traceableConfiguration/tcManageIndenture/tcManageIndenture.component';

import sfeTcDetail from '../sfeTcDetail/sfeTcDetail'


let tcManageIndentureComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let tcManageIndenture = angular.module( 'sfeTcManageIndenture', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'treeList', tcManageIndentureIp.name, tcManageIndentureNc.name,
     tcManageIndentureRi.name, tcManageIndentureTi.name, tcManageIndentureDm.name, tcManageIndentureRouting.name,
     tcManageIndentureConfig.name, 'sfeTcDetail'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.shopfloorexecution.sfetraceableconfiguration.sfetcmanageindenture', {
                "url":      '/sfetcmanageindenture',
                "template": '<sfetcmanageindenture></sfetcmanageindenture>'
            } );
    } )
    .directive( 'sfetcmanageindenture', tcManageIndentureComponent )
    .factory( 'tcManageIndentureService', tcManageIndentureService.factory );

export default tcManageIndenture;