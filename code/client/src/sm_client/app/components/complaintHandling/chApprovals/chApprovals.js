// LINT_TAG C931E820C162D76C505754D58CA896336B651511B4693B6B1E321CC04FCE8881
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
                "template": '<chapprovals></chapprovals>'
            } );
    } )
    .directive( 'chapprovals', chApprovalsComponent )
    .factory( 'chApprovalsService', chApprovalsService.factory );

export default chApprovals;