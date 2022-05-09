// LINT_TAG 7FE67EDF65FFE252FC39400C017111198A3D5DF2CF67E4B0B99413ECB9995A51
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import TreeList from '../../treeList/treeList';
import tcManageIndentureIp from './tcManageIndentureIp/tcManageIndentureIp';
import tcManageIndentureNc from './tcManageIndentureNc/tcManageIndentureNc';
import tcManageIndentureRi from './tcManageIndentureRi/tcManageIndentureRi';
import tcManageIndentureTi from './tcManageIndentureTi/tcManageIndentureTi';
// import tcManageIndentureDm from './tcManageIndentureDm/tcManageIndentureDm';
import tcManageIndentureRouting from './tcManageIndentureRouting/tcManageIndentureRouting';
import tcManageIndentureConfig from './tcManageIndentureConfig/tcManageIndentureConfig';
import tcManageIndentureEventHistory from './tcManageIndentureEventHistory/tcManageIndentureEventHistory';
import conditionalFormatting from '../../common/conditionFormat/conditionFormat';

import tcManageIndentureComponent from './tcManageIndenture.component';
import tcManageIndentureService from './tcManageIndenture.svc';

let tcManageIndenture = angular.module( 'tcManageIndenture', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'treeList', tcManageIndentureIp.name,
    tcManageIndentureNc.name, tcManageIndentureRi.name, tcManageIndentureTi.name,
    tcManageIndentureRouting.name, tcManageIndentureConfig.name,
    tcManageIndentureEventHistory.name, conditionalFormatting.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.traceableconfiguration.tcmanageindenture', {
                "url":      '/tcmanageindenture',
                "template": '<tcmanageindenture></tcmanageindenture>'
            } );
    } )
    .directive( 'tcmanageindenture', tcManageIndentureComponent )
    .factory( 'tcManageIndentureService', tcManageIndentureService.factory );

export default tcManageIndenture;
