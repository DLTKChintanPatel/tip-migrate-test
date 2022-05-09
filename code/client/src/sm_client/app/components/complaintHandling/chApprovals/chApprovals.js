// LINT_TAG 6DBB819D0204AB5A6A7C536BDD08E0FEAEEEF2C8864BFC3CB9AC19CE9F489541
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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