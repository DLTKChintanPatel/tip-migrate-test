'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import smSubtiersComponent from './smSubtiers.component';
import smSubtiersService from './smSubtiers.svc';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaUi/tipqaUi';

let smSubtiers = angular.module('smSubtiers', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.suppliermaster.smsubtiers', {
                url: '/smsubtiers',
                template: '<smsubtiers></smsubtiers>',
                params: { 
                    smType : null   //Used on create of new CA
                },
            });
    })
.directive('smsubtiers', smSubtiersComponent)
.factory('smSubtiersService', smSubtiersService.factory);

export default smSubtiers;