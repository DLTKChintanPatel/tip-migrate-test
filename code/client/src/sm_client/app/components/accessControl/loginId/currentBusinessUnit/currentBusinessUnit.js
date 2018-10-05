// LINT_TAG E5F21C9473F18AD342DB62135CBBD47B4F77E7FBF031FB9594FD224AF7738122
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import currentBusinessUnitComponent from './currentBusinessUnit.component';
import currentBusinessUnitService from './currentBusinessUnit.svc';
import departmentFindForm from '../../../common/departmentFindForm/departmentFindForm';
import loginIdFindForm from '../../../common/loginIdFindForm/loginIdFindForm';
import personnelTitleFindFoem from '../../../common/personnelTitleFindForm/personnelTitleFindForm';
import workShiftFindForm from '../../../common/workShiftFindForm/workShiftFindForm';

let currentBusinessUnit = angular.module('currentBusinessUnit', [
    'ui.router','dx','ngSanitize','app.common', 'grid',
    departmentFindForm.name,
    loginIdFindForm.name,
    personnelTitleFindFoem.name,
    workShiftFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.loginid.currentbusinessunit', {
                url: '/currentbusinessunit',
                template: '<currentbusinessunit></currentbusinessunit>'
            });
    })
.directive('currentbusinessunit', currentBusinessUnitComponent)
.factory('currentBusinessUnitService', currentBusinessUnitService.factory);

export default currentBusinessUnit;
