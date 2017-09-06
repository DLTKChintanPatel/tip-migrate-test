'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import smAssociatedSubtiersComponent from './smAssociatedSubtiers.component';
import smAssociatedSubtiersService from './smAssociatedSubtiers.svc';

let smAssociatedSubtiers = angular.module('smAssociatedSubtiers', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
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