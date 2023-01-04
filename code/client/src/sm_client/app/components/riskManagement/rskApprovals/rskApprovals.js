// LINT_TAG 65431E069F2CDB830927AA7247503EA3EE25905DAD33540D799085B09C7618D5
'use strict';

import 'angular-sanitize';
import 'angular-ui-router';
import angular from 'angular';
import * as jQuery from 'jquery';
import Grid from '../../grid/grid';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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