// LINT_TAG 7B56A406665594D7F29F9C9F589A08714F161106A04A01B481FBB90C1B15754B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import woOpStepRelComponent from './woOpStepRel.component';
import woOpStepRelService from './woOpStepRel.svc';
import departmentFindFormModule from '../../../common/departmentFindForm/departmentFindForm';
import workCenterFind from '../../../common/workCenterFind/workCenterFind';
import processCodeFindForm from '../../../common/processCodeFindForm/processCodeFindForm';
import assetNumberFindForm from '../../../common/assetNumberFindForm/assetNumberFindForm';
import skillLevelFindForm from '../../../common/skillLevelFindForm/skillLevelFindForm';
import operationFindForm from '../../../common/operationFindForm/operationFindForm';

let woOpStepRel = angular.module('woOpStepRel', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    departmentFindFormModule.name, workCenterFind.name, processCodeFindForm.name, assetNumberFindForm.name, skillLevelFindForm.name, operationFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.masterdata.mdworkorder.woopsteprel', {
                "url":      '/woopsteprel',
                "template": '<woopsteprel></woopsteprel>'
            });
    })
    .directive('woopsteprel', woOpStepRelComponent)
    .factory('woOpStepRelService', woOpStepRelService.factory);

export default woOpStepRel;