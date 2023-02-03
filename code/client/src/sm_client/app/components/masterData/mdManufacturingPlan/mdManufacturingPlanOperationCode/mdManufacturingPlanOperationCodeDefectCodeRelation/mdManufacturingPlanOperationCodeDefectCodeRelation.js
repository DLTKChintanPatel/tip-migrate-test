// LINT_TAG 84BD42B6142ED455D2EDFD034D10FC813357415F7949E68D467FB987ED0A273E
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import operationCodeDefectRelationComponent from '../../../../codeMaintenance/operationCodeOld/operationCodeDefectRelation/operationCodeDefectRelation.component';
import operationCodeDefectRelationService from '../../../../codeMaintenance/operationCodeOld/operationCodeDefectRelation/operationCodeDefectRelation.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import 'angular-ui-sortable';
import grid from '../../../../grid/grid';
import defectCodeFindForm from '../../../../common/defectCodeFindForm/defectCodeFindForm';

let mdManufacturingPlanOperationCodeDefectCodeRelation = angular.module('mdManufacturingPlanOperationCodeDefectCodeRelation', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'ui.sortable',
    defectCodeFindForm.name,
    grid.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodedefectcoderelation', {
                "url":      '/mdmanufacturingplanoperationcodedefectcoderelation',
                "template": '<mdmanufacturingplanoperationcodedefectcoderelation></mdmanufacturingplanoperationcodedefectcoderelation>'
            });
    })
    .directive('mdmanufacturingplanoperationcodedefectcoderelation', operationCodeDefectRelationComponent)
    .factory('operationCodeDefectRelationService', operationCodeDefectRelationService.factory);

export default mdManufacturingPlanOperationCodeDefectCodeRelation;