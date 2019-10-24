// LINT_TAG C2866D3AEE114947105E35AC72958DA6F1CBCCF09114B0CBD896778D494CA13B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import woOpStepRelComponent from './woOpStepRel.component';
import woOpStepRelService from './woOpStepRel.svc';
import departmentFindFormModule from '../../../common/departmentFindForm/departmentFindForm';
import workCenterFindFormModule from '../../../common/workCenterFind/workCenterFind';
import processCodeFindForm from '../../../common/processCodeFindForm/processCodeFindForm';
import assetNumberFindForm from '../../../common/assetNumberFindForm/assetNumberFindForm';
import skillLevelFindForm from '../../../common/skillLevelFindForm/skillLevelFindForm';
import operationFindForm from '../../../common/operationFindForm/operationFindForm';

let woOpStepRel = angular.module('woOpStepRel', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    departmentFindFormModule.name, workCenterFindFormModule.name, processCodeFindForm.name, assetNumberFindForm.name, skillLevelFindForm.name, operationFindForm.name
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