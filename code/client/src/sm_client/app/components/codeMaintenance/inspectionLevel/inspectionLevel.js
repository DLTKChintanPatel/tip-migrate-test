// LINT_TAG 929F338748AFF5983262678497ED886361CD1D4F7B177B7E69FC06390AFB22D5
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import inspectionLevelComponent from './inspectionLevel.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import inspectionLevelList from './inspectionLevelList/inspectionLevelList';
import inspectionLevelFormView from './inspectionLevelFormView/inspectionLevelFormView';
import inspectionLevelService from './inspectionLevel.svc';
import inspectionLevelDomain from './inspectionLevel.domain';

import 'angular-ui-sortable';
let inspectionLevel = angular.module('inspectionLevel', [
    'ui.router',
    'ui.bootstrap',
    inspectionLevelList.name,
    inspectionLevelFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.inspectionlevel', {
                abstract: true,
                url: '/inspectionlevel',
                template: '<inspectionlevel></inspectionlevel>'
            });
    })
.directive('inspectionlevel', inspectionLevelComponent)
.factory('inspectionLevelDomain', inspectionLevelDomain.factory)
.factory('inspectionLevelService', inspectionLevelService.factory)
export default inspectionLevel;