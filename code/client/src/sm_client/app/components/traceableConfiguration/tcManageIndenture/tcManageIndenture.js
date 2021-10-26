// LINT_TAG 5A14B1E23DE733996B4825AED220C7FBC6E29257F418510315643DC159DABC13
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
import logEventViewEvent from '../../logEvents/logEventsViewEvent/logEventsViewEvent';

import tcManageIndentureComponent from './tcManageIndenture.component';
import tcManageIndentureService from './tcManageIndenture.svc';

let tcManageIndenture = angular.module( 'tcManageIndenture', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'treeList', tcManageIndentureIp.name,
    tcManageIndentureNc.name, tcManageIndentureRi.name, tcManageIndentureTi.name,
    tcManageIndentureRouting.name, tcManageIndentureConfig.name, logEventViewEvent.name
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
