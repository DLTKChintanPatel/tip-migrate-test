// LINT_TAG DCE983BBFC035C2767735CF869F55B06EDC024F3F16F0B53B59C875350DB26D3
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import costWorkTypeComponent from './costWorkType.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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