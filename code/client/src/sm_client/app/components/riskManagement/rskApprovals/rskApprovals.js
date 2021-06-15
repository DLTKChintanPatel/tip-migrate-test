// LINT_TAG F6DE97AEBC7BFFFF836685076CD5AED114FC1DD93E1B537731B9FC9B5D7022DB
'use strict';

import 'angular-sanitize';
import 'angular-ui-router';
import angular from 'angular';
import * as jQuery from 'jquery';
import Grid from '../../grid/grid';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import rskApprovalsService from './rskApprovals.svc';
import rskApprovalsComponent from './rskApprovals.component';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import reassigneeFindForm from '../../common/reassigneeFindForm/reassigneeFindForm';

let rskApprovals = angular.module('rskApprovals', [
    'ui.router',
    'dx',
    'ngSanitize',
    'app.common',
    'grid',
    infoDrilldownForm.name,
    reassigneeFindForm.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.riskmanagement.rskapprovals', {
                "url":      '/rskapprovals',
                "template": '<rskapprovals></rskapprovals>'
            });
    })
    .directive('rskapprovals', rskApprovalsComponent)
    .factory('rskApprovalsService', rskApprovalsService.factory);

export default rskApprovals;