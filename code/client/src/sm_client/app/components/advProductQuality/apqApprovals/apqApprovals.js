// LINT_TAG 44579EFF16C4379C3BFEB7250A81D50F8ED0123A0B8762ED810CFA3A6CB946B1
'use strict';

import 'angular-sanitize';
import 'angular-ui-router';
import angular from 'angular';
import * as jQuery from 'jquery';
import Grid from '../../grid/grid';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import apqApprovalsService from './apqApprovals.svc';
import apqApprovalsComponent from './apqApprovals.component';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import reassigneeFindForm from '../../common/reassigneeFindForm/reassigneeFindForm';

let apqApprovals = angular.module('apqApprovals', [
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
            .state('app.advproductquality.apqapprovals', {
                "url":      '/apqapprovals',
                "template": '<apqapprovals></apqapprovals>'
            });
    })
    .directive('apqapprovals', apqApprovalsComponent)
    .factory('apqApprovalsService', apqApprovalsService.factory);

export default apqApprovals;