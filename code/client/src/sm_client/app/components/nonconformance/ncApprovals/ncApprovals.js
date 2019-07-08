// LINT_TAG 29FC1E88D8DF6D3381F53BD8384E19187F984C841A0190B8FDBA57033652BED7
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import ncApprovalsService from './ncApprovals.svc';
import ncApprovalsComponent from './ncApprovals.component';

let ncApprovals = angular.module( 'ncApprovals', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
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