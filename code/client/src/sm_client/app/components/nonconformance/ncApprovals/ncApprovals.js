// LINT_TAG A35A9119DC029D5E1980AFD86CCA5497B97B7BA2E103CD77C89AB1E0B4B93303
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
                    "canAutoProcess": null,
                    "reverse":        false
                },
            } );
    } )
    .directive( 'ncapprovals', ncApprovalsComponent )
    .factory( 'ncApprovalsService', ncApprovalsService.factory );

export default ncApprovals;
