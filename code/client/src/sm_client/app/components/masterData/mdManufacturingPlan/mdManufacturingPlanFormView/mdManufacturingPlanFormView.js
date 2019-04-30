// LINT_TAG A1FDEDBB03CA8929956A6B2251FCCF608EFF16C0C62269569A85488C13DC424A
'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';

import mdManufacturingPlanFormViewComponent from './mdManufacturingPlanFormView.component';
import MdManufacturingPlanFormViewService from './mdManufacturingPlanFormView.svc';
import partNumberFindFormModule from '../../../common/partNumberFindForm/partNumberFindForm';

let mdManufacturingPlanFormView = angular.module('mdManufacturingPlanFormView', [
    'ui.router',
    'ui.bootstrap',
    partNumberFindFormModule.name
])
.config(($stateProvider, $urlRouterProvider)=> {
    $urlRouterProvider.otherwise('/');
    $stateProvider.state('app.masterdata.mdmanufacturingplan.mdmanufacturingplanformview', {
        url: '/mdmanufacturingplanformview',
        template: '<mdmanufacturingplanformview></mdmanufacturingplanformview>'
    });
})
.directive('mdmanufacturingplanformview', mdManufacturingPlanFormViewComponent)
.factory('mdManufacturingPlanFormViewService', MdManufacturingPlanFormViewService.factory)

export default mdManufacturingPlanFormView;