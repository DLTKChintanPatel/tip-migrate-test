// LINT_TAG 885702701614D3F9BC509872546BD9871FF40E6CA0DA5DBFCD4019FBD9294846
'use strict';

import 'angular-sanitize';
import 'angular-ui-router';
import angular from 'angular';
import * as jQuery from 'jquery';
import Grid from '../../grid/grid';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import fmeApprovalsService from './fmeApprovals.svc';
import fmeApprovalsComponent from './fmeApprovals.component';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import reassigneeFindForm from '../../common/reassigneeFindForm/reassigneeFindForm';

let fmeApprovals = angular.module('fmeApprovals', [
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
            .state('app.advproductquality.fmeapprovals', {
                "url":      '/fmeapprovals',
                "template": '<fmeapprovals></fmeapprovals>'
            });
    })
    .directive('fmeapprovals', fmeApprovalsComponent)
    .factory('fmeApprovalsService', fmeApprovalsService.factory);

export default fmeApprovals;