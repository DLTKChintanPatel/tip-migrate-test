// LINT_TAG 959A8C7B0A4C996B76957ED40477B72184D0DBA51741F6E933B0525391802536
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import costWorkTypeComponent from './costWorkType.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import costWorkTypeQuery from './costWorkTypeQuery/costWorkTypeQuery';
import costWorkTypeList from './costWorkTypeList/costWorkTypeList';
import costWorkTypeFormView from './costWorkTypeFormView/costWorkTypeFormView';
import costWorkTypeService from './costWorkType.svc';
import costWorkTypeDomain from './costWorkType.domain';

import 'angular-ui-sortable';

let costWorkType = angular.module('costWorkType', [
    'ui.router',
    'ui.bootstrap',
    costWorkTypeQuery.name,
    costWorkTypeList.name,
    costWorkTypeFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.costworktype', {
                abstract: true,
                url: '/costworktype',
                template: '<costworktype></costworktype>'
            });
    })
.directive('costworktype', costWorkTypeComponent)
.factory('costWorkTypeDomain', costWorkTypeDomain.factory)
.factory('costWorkTypeService', costWorkTypeService.factory)
export default costWorkType;