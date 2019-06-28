// LINT_TAG 4FCB3173CCE516F464E1AB9BAA93FD12C19103DBCC9FF8510AC5A9F93EBCED0B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import ReassigneeFindForm from '../../common/reassigneeFindForm/reassigneeFindForm';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import ncApprovalsService from './ncApprovals.svc';
import ncApprovalsComponent from './ncApprovals.component';

let ncApprovals = angular.module( 'ncApprovals', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'reassigneefindform', 'infodrilldownform'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.nonconformance.ncapprovals', {
                "url":      '/ncapprovals',
                "template": '<ncapprovals></ncapprovals>',
                "params":   {
                    "canAutoProcess": null
                },
            } );
    } )
    .directive( 'ncapprovals', ncApprovalsComponent )
    .factory( 'ncApprovalsService', ncApprovalsService.factory );

export default ncApprovals;