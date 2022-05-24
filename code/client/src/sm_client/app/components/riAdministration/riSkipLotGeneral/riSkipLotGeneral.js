// LINT_TAG C9C7ED6D4322B6AEF595CF7ECF16CB706AB5F5A11E09319C35BF97F844A9C02C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import riSkipLotGeneralComponent from './riSkipLotGeneral.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import riSkipLotGeneralQuery from './riSkipLotGeneralQuery/riSkipLotGeneralQuery';
import riSkipLotGeneralList from './riSkipLotGeneralList/riSkipLotGeneralList';
import riSkipLotGeneralFormView from './riSkipLotGeneralFormView/riSkipLotGeneralFormView';
import riSkipLotGeneralService from './riSkipLotGeneral.svc';
import riSkipLotGeneralDomain from './riSkipLotGeneral.domain';

import 'angular-ui-sortable';

let riSkipLotGeneral = angular.module('riSkipLotGeneral', [
    'ui.router',
    'ui.bootstrap',
    riSkipLotGeneralQuery.name,
    riSkipLotGeneralList.name,
    riSkipLotGeneralFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riskiplotgeneral', {
                abstract: true,
                url: '/riskiplotgeneral',
                template: '<riskiplotgeneral></riskiplotgeneral>'
            });
    })
.directive('riskiplotgeneral', riSkipLotGeneralComponent)
.factory('riSkipLotGeneralDomain', riSkipLotGeneralDomain.factory)
.factory('riSkipLotGeneralService', riSkipLotGeneralService.factory)
export default riSkipLotGeneral;
