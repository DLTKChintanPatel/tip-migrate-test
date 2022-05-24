// LINT_TAG 10006288EF325687BEB62770F2125DB9D9EF3DA534B8048545B6689759FB44EE
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import caApprovalsComponent from './caApprovals.component';
import ReassigneeFindForm from '../../common/reassigneeFindForm/reassigneeFindForm';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import caApprovalsService from './caApprovals.svc';

let caApprovals = angular.module('caApprovals', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'reassigneefindform', 'infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.correctiveaction.caapprovals', {
                "url":      '/caapprovals',
                "template": '<caapprovals></caapprovals>',
                "params":   {
                    "canAutoProcess": null
                },
            });
    })
    .directive('caapprovals', caApprovalsComponent)
    .factory('caApprovalsService', caApprovalsService.factory);

export default caApprovals;