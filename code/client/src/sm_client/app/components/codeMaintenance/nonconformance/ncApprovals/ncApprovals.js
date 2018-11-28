// LINT_TAG 11603C78C758E1914929EE2B22F422C702EA79C40E626DE9E271A0AC55BD3A58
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
                "template": '<ncapprovals></ncapprovals>'
            } );
    } )
    .directive( 'ncapprovals', ncApprovalsComponent )
    .factory( 'ncApprovalsService', ncApprovalsService.factory );

export default ncApprovals;