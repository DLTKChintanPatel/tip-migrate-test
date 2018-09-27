// LINT_TAG B832249A9FC4DE3DFD6CEFD68F9B0B728591AA9B45F39CC2EEC46B7C3A5C107B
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

let currentBusinessUnit = angular.module('currentBusinessUnit', [
    'ui.router','dx','ngSanitize','app.common', 'grid',
    departmentFindForm.name,
    loginIdFindForm.name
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