// LINT_TAG A7FDBDA20506B1CC0D60E44615136D74F86AC24049F53F65B575DFA1120D1AB7
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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