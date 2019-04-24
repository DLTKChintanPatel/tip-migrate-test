'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import 'angular-ui-sortable';
import grid from '../../../../grid/grid';
import inspectionSkillLevelFindForm from '../../../../common/inspectionSkillLevelFindForm/inspectionSkillLevelFindForm';
import operationCodeSkillLevelRelationComponent from '../../../../codeMaintenance/operationCode/operationCodeSkillLevelRelation/operationCodeSkillLevelRelation.component';

let mdManufacturignPlanOperationCodeSkillLevelRelation = angular.module('mdManufacturignPlanOperationCodeSkillLevelRelation', [
    'ui.router','dx','ngSanitize','app.common','ui.sortable',
    inspectionSkillLevelFindForm.name,
    grid.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodeskilllevelrelation', {
                url: '/mdmanufacturingplanoperationcodeskilllevelrelation',
                template: '<mdmanufacturingplanoperationcodeskilllevelrelation></mdmanufacturingplanoperationcodeskilllevelrelation>'
            });
    })
.directive('mdmanufacturingplanoperationcodeskilllevelrelation', operationCodeSkillLevelRelationComponent);

export default mdManufacturignPlanOperationCodeSkillLevelRelation;