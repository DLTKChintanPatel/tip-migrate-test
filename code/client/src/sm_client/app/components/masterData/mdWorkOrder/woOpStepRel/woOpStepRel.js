// LINT_TAG F326BBBBBBC3D6935B1DC3CC1EEEED7366C195E1C5381089BA33CEF5410AF987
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


let woOpStepRel = angular.module('woOpStepRel', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    departmentFindFormModule.name, workCenterFindFormModule.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.masterdata.mdworkorder.woopsteprel', {
                url: '/woopsteprel',
                template: '<woopsteprel></woopsteprel>'
            });
    })
.directive('woopsteprel', woOpStepRelComponent)
.factory('woOpStepRelService', woOpStepRelService.factory);

export default woOpStepRel;