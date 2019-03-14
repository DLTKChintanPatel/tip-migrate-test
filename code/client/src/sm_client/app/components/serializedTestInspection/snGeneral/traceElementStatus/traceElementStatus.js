// LINT_TAG 2406C76EBF942FF1AEEE5CB5909513F11BFB0F087446D6976F16084061CFE932
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import traceElementStatusComponent from './traceElementStatus.component.js';
import traceElementStatusDomain from './traceElementStatus.domain.js';
import traceElementStatusService from './traceElementStatus.svc.js';
import 'angular-ui-sortable';
import traceElementStatusQuery from './traceElementStatusQuery/traceElementStatusQuery.js';
import traceElementStatusList from './traceElementStatusList/traceElementStatusList.js';
import traceElementStatusFormView from './traceElementStatusFormView/traceElementStatusFormView.js';


let traceElementStatus = angular.module( 'app.traceelementstatus', [
    'ui.router',
    'ui.bootstrap',
    traceElementStatusQuery.name,
    traceElementStatusList.name,
    traceElementStatusFormView.name,
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.traceelementstatus', {
                "abstract": true,
                "url":      '/traceelementstatus',
                "template": '<traceelementstatus></traceelementstatus>'
            } );
    } )
    .directive( 'traceelementstatus', traceElementStatusComponent )
    .factory( 'traceelementstatusdomain', traceElementStatusDomain.factory )
    .factory( 'traceelementstatusservice', traceElementStatusService.factory );
export default traceElementStatus;
