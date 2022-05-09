// LINT_TAG F6DE97AEBC7BFFFF836685076CD5AED114FC1DD93E1B537731B9FC9B5D7022DB
'use strict';

import 'angular-sanitize';
import 'angular-ui-router';
import angular from 'angular';
import * as jQuery from 'jquery';
import Grid from '../../grid/grid';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import cmApprovalsService from './cmApprovals.svc';
import cmApprovalsComponent from './cmApprovals.component';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import reassigneeFindForm from '../../common/reassigneeFindForm/reassigneeFindForm';

let cmApprovals = angular.module('cmApprovals', [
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
            .state('app.changemanagement.cmapprovals', {
                "url":      '/cmapprovals',
                "template": '<cmapprovals></cmapprovals>'
            });
    })
    .directive('cmapprovals', cmApprovalsComponent)
    .factory('cmApprovalsService', cmApprovalsService.factory);

export default cmApprovals;