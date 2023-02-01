// LINT_TAG 6536861809A36782458F5D402056A40390A62305BBB8A8C68AB141F77F16536C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import 'angular-ui-sortable';
import grid from '../../../../grid/grid';
import inspectionSkillLevelFindForm from '../../../../common/inspectionSkillLevelFindForm/inspectionSkillLevelFindForm';
import operationCodeSkillLevelRelationComponent from '../../../../codeMaintenance/operationCodeOld/operationCodeSkillLevelRelation/operationCodeSkillLevelRelation.component';
import operationCodeSkillLevelRelationService from '../../../../codeMaintenance/operationCodeOld/operationCodeSkillLevelRelation/operationCodeSkillLevelRelation.svc';

let mdManufacturignPlanOperationCodeSkillLevelRelation = angular.module('mdManufacturignPlanOperationCodeSkillLevelRelation', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'ui.sortable',
    inspectionSkillLevelFindForm.name,
    grid.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodeskilllevelrelation', {
                "url":      '/mdmanufacturingplanoperationcodeskilllevelrelation',
                "template": '<mdmanufacturingplanoperationcodeskilllevelrelation></mdmanufacturingplanoperationcodeskilllevelrelation>'
            });
    })
    .directive('mdmanufacturingplanoperationcodeskilllevelrelation', operationCodeSkillLevelRelationComponent)
    .factory('operationCodeSkillLevelRelationService', operationCodeSkillLevelRelationService.factory);

export default mdManufacturignPlanOperationCodeSkillLevelRelation;