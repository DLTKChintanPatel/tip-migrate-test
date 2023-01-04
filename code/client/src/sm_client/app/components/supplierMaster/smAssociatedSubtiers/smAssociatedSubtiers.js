'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaui/tipqaUi';
import smAssociatedSubtiersComponent from './smAssociatedSubtiers.component';
import smAssociatedSubtiersService from './smAssociatedSubtiers.svc';
import SupplierFindForm from '../../common/supplierFindForm/supplierFindForm';

let smAssociatedSubtiers = angular.module('smAssociatedSubtiers', [
	'ui.router','ui.bootstrap','dx','ngSanitize','app.common', 'grid','adminuidrawer','tipqauicomponent','supplierfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.suppliermaster.smassociatedsubtiers', {
                url: '/smassociatedsubtiers',
                template: '<smassociatedsubtiers></smassociatedsubtiers>'
            });
    })
.directive('smassociatedsubtiers', smAssociatedSubtiersComponent)
.factory('smAssociatedSubtiersService', smAssociatedSubtiersService.factory);

export default smAssociatedSubtiers;