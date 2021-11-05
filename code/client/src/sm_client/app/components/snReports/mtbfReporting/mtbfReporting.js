// LINT_TAG 154D35DDC22F1CFA71399487E8109CCE76CD3548340181E3B1E2BD2B3FC27AEF
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import mtbfReportingComponent from './mtbfReporting.component.js';
import mtbfReportingService from './mtbfReporting.svc';

import PartNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';
import ProgramFindForm from '../../common/programFindForm/programFindForm';
import CommodityFindForm from '../../common/commodityFindForm/commodityFindForm';
import ModelNumberFindForm from '../../common/modelNumberFindForm/modelNumberFindForm';
import PartCriticalityFindForm from '../../common/partCriticalityFindForm/partCriticalityFindForm';
import ProductGroupFindForm from '../../common/productGroupFindForm/productGroupFindForm';

let mtbfReporting = angular.module('mtbfReporting', [
    'ui.router',
    'ui.bootstrap',
    PartNumberFindForm.name,
    ProgramFindForm.name,
    CommodityFindForm.name,
    ModelNumberFindForm.name,
    PartCriticalityFindForm.name,
    ProductGroupFindForm.name
]).config(($stateProvider, $urlRouterProvider) => {
    $urlRouterProvider.otherwise('/');
    $stateProvider.state('app.snreports.mtbfreporting', {
        "url":      '/mtbfreporting',
        "template": '<mtbfreporting></mtbfreporting>'
    });
})
    .directive('mtbfreporting', mtbfReportingComponent)
    .factory('mtbfReportingService', mtbfReportingService.factory);

export default mtbfReporting;
