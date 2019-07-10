// LINT_TAG AE0139D9DD7AF784F8E8051F74879C21EACBBF195AD62539D4170D5BFA57BD1E
'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';

import mdManufacturingPlanFormViewComponent from './mdManufacturingPlanFormView.component';
import MdManufacturingPlanFormViewService from './mdManufacturingPlanFormView.svc';
import partNumberFindFormModule from '../../../common/partNumberFindForm/partNumberFindForm';
import infoDrilldownForm from '../../../common/infoDrilldownForm/infoDrilldownForm';

let mdManufacturingPlanFormView = angular.module('mdManufacturingPlanFormView', [
    'ui.router',
    'ui.bootstrap',
    partNumberFindFormModule.name
])
    .config(($stateProvider, $urlRouterProvider)=> {
        $urlRouterProvider.otherwise('/');
        $stateProvider.state('app.masterdata.mdmanufacturingplan.mdmanufacturingplanformview', {
            "url":      '/mdmanufacturingplanformview',
            "template": '<mdmanufacturingplanformview></mdmanufacturingplanformview>'
        });
    })
    .directive('mdmanufacturingplanformview', mdManufacturingPlanFormViewComponent)
    .factory('mdManufacturingPlanFormViewService', MdManufacturingPlanFormViewService.factory);

export default mdManufacturingPlanFormView;