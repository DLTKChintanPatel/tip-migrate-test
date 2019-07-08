// LINT_TAG 27EB20609AFAE0256F444AAB30786C12820B5F3D7500134B8B3FC0E55467C747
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