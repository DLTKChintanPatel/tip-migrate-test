// LINT_TAG C3AAE12F8B5EB3E1305482376AAD7A8FAD548DA25B2AB6D2A2D23CDF3049FEF
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import woOpStepRelComponent from './woOpStepRel.component';
import woOpStepRelService from './woOpStepRel.svc';
import departmentFindFormModule from '../../common/departmentFindForm/departmentFindForm';
import workCenterFindFormModule from '../../common/workCenterFind/workCenterFind';

let woOpStepRel = angular.module('woOpStepRel', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    departmentFindFormModule.name, workCenterFindFormModule.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.workinstruction.workorderinstructionsteprelation', {
                "url":      '/workorderinstructionsteprelation',
                "template": '<workorderinstructionsteprelation></workorderinstructionsteprelation>'
            });
    })
    .directive('workorderinstructionsteprelation', woOpStepRelComponent)
    .factory('woOpStepRelService', woOpStepRelService.factory);

export default woOpStepRel;