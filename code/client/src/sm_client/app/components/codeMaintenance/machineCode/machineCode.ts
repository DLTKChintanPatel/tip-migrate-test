// LINT_TAG 46A61CB73E79ED0D4629F94030C1AC06FED436A7A9AC1B7BF68D3196633648C7
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import machineCodeComponent from './machineCode.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
// import machineCodeQuery from './machineCodeQuery/machineCodeQuery';
// import machineCodeList from './machineCodeList/machineCodeList';
// import machineCodeFormView from './machineCodeFormView/machineCodeFormView';
import machineCodeService from './machineCode.svc';
import machineCodeDomain from './machineCode.domain';

import 'angular-ui-sortable';
import {downgradeComponent} from '@angular/upgrade/static';
import { MachineCodeQuery } from './machineCodeQuery/machineCodeQuery.component';
import { MachineCodeFormView } from './machineCodeFormView/machineCodeFormView.component';
import { MachineCodeList } from './machineCodeList/machineCodeList.component';

let machineCode = angular.module('machineCode', [
    'ui.router',
    'ui.bootstrap',
    // machineCodeQuery.name,
    // machineCodeList.name,
    // machineCodeFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.machinecode', {
                abstract: true,
                url: '/machinecode',
                template: '<machinecode></machinecode>'
            });
    })
.directive('machinecode', machineCodeComponent)
.directive('machinecodequery', downgradeComponent({component: MachineCodeQuery}))
.directive('machinecodeformview', downgradeComponent({component: MachineCodeFormView}))
.directive('machinecodelist', downgradeComponent({component: MachineCodeList}))
.factory('machineCodeDomain', machineCodeDomain.factory)
.factory('machineCodeService', machineCodeService.factory)

export default machineCode;