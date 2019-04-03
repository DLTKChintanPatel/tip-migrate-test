// LINT_TAG 27FE31A236B16D44F98512D4CFD0B23D6253A2D748C389DCBA7BCBDDBF33E4AE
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
import gtProcessCalResult from './gtProcessCalResult/gtProcessCalResult';
import gtProcessPmResult from './gtProcessPmResult/gtProcessPmResult';
import GtProcessCaliResults from './gtResults/gtProcessCaliResults/gtProcessCaliResults';
// import RINonTraceableResult from './receivingInspectionResult/nonTraceableResult/nonTraceableResult';
//'warehousefindform',
let gtProcessModule = angular.module( 'app.gtprocess', [
    'ui.router', 'ui.bootstrap',
    gtProcessList.name,
    gtProcessIdent.name,
    gtProcessCalResult.name,
    gtProcessPmResult.name,
    GtProcessCaliResults.name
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
