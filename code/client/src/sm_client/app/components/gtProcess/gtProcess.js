// LINT_TAG 27649F6F3055CEF8F2D6D25CC2345DBE1A6C2D65A079572FA8DC0C64682AE8D0
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

import gtProcessComponent from './gtProcess.component';
import gtProcessDomain from './gtProcess.domain';
import gtProcessService from './gtProcess.svc';

import gtProcessList from './gtProcessList/gtProcessList';
import gtProcessIdent from './gtProcessIdent/gtProcessIdent';
import gtProcessToolCriteria from './gtProcessToolCriteria/gtProcessToolCriteria';
import gtProcessPmResult from './gtProcessPmResult/gtProcessPmResult';
import GtProcessCaliResults from './gtResults/gtProcessCaliResults/gtProcessCaliResults';
import GtProcessPmResults from './gtResults/gtProcessPmResults/gtProcessPmResults';

// import RINonTraceableResult from './receivingInspectionResult/nonTraceableResult/nonTraceableResult';
//'warehousefindform',
let gtProcessModule = angular.module( 'app.gtprocess', [
    'ui.router', 'ui.bootstrap',
    gtProcessList.name,
    gtProcessIdent.name,
    gtProcessToolCriteria.name,
    gtProcessPmResult.name,
    GtProcessCaliResults.name,
    GtProcessPmResults.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );
        $stateProvider
            .state( 'app.gtprocess', {
                "abstract": true,
                "url":      '/gtprocess',
                "template": '<gtprocess></gtprocess>'
            } );
    } )
    .directive( 'gtprocess', gtProcessComponent )
    .factory( 'gtprocessservice', gtProcessService.factory )
    .factory( 'gtprocessdomain', gtProcessDomain.factory );

export default gtProcessModule;
