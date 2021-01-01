// LINT_TAG 70622A683BF7309C9E3E24E38173B93385BCB4E6FF2336D226E15D57899DF9BB
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../grid/grid';
import TreeList from '../../treeList/treeList';
import tcManageIndentureIp from './tcManageIndentureIp/tcManageIndentureIp';
import tcManageIndentureNc from './tcManageIndentureNc/tcManageIndentureNc';
import tcManageIndentureRi from './tcManageIndentureRi/tcManageIndentureRi';
import tcManageIndentureTi from './tcManageIndentureTi/tcManageIndentureTi';
// import tcManageIndentureDm from './tcManageIndentureDm/tcManageIndentureDm';
import tcManageIndentureRouting from './tcManageIndentureRouting/tcManageIndentureRouting';
import tcManageIndentureConfig from './tcManageIndentureConfig/tcManageIndentureConfig';

import tcManageIndentureComponent from './tcManageIndenture.component';
import tcManageIndentureService from './tcManageIndenture.svc';

let tcManageIndenture = angular.module( 'tcManageIndenture', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'treeList', tcManageIndentureIp.name,
    tcManageIndentureNc.name, tcManageIndentureRi.name, tcManageIndentureTi.name,
    tcManageIndentureRouting.name, tcManageIndentureConfig.name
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
