'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import workCenterComponent from './workCenter.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import workCenterService from './workCenter.svc';
import workCenterQuery from './workCenterQuery/workCenterQuery';
import workCenterList from './workCenterList/workCenterList';
import workCenterFormView from './workCenterFormView/workCenterFormView';
import workCenterDomain from './workCenter.domain';

import 'angular-ui-sortable';

let workCenter = angular.module('workcenter', [
    'ui.router',
    'ui.bootstrap',
    workCenterQuery.name,
    workCenterList.name,
    workCenterFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.workcenter', {
                abstract: false,
                url: '/workcenter',
                params: {
                    accessType: null,
                },
                template: '<workcenter></workcenter>'
            });
    })
.directive('workcenter', workCenterComponent)
.factory('workcenterdomain', workCenterDomain.factory)
.factory('workcenterservice', workCenterService.factory)
export default workCenter;