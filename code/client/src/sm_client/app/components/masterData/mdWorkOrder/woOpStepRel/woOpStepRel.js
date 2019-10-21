// LINT_TAG F6AE3C60BC6F7F6C65FE7C4E10D258AA75550ADD2B358BEFB71EB0A07312AB95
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