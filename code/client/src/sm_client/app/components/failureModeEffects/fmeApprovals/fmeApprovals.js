// LINT_TAG 61E183EE2AC9A64B7510722158FCFF575DC373569F753CCF7B09E35E2551F4D3
'use strict';

import 'angular-sanitize';
import 'angular-ui-router';
import angular from 'angular';
import * as jQuery from 'jquery';
import Grid from '../../grid/grid';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
            .state('app.failuremodeeffects.fmeapprovals', {
                "url":      '/fmeapprovals',
                "template": '<fmeapprovals></fmeapprovals>'
            });
    })
    .directive('fmeapprovals', fmeApprovalsComponent)
    .factory('fmeApprovalsService', fmeApprovalsService.factory);

export default fmeApprovals;