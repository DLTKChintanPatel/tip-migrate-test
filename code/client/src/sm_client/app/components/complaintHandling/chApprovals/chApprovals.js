// LINT_TAG 6D9BC43DAA7AA2F77B1C7BEA6B365619C1489EF1E5F2415955686573DAF064CD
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
import chApprovalsService from './chApprovals.svc';
import chApprovalsComponent from './chApprovals.component';

let chApprovals = angular.module( 'chApprovals', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'reassigneefindform', 'infodrilldownform'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.complainthandling.chapprovals', {
                "url":      '/chapprovals',
                "template": '<chapprovals></chapprovals>',
                "params":   {
                    "canAutoProcess": null
                },
            } );
    } )
    .directive( 'chapprovals', chApprovalsComponent )
    .factory( 'chApprovalsService', chApprovalsService.factory );

export default chApprovals;