// LINT_TAG A04DF1FDC60C30B48CCB6263D567665879859C9246E55911CE31733C61743EE3
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import Grid from '../grid/grid';
import * as dx from 'DevExpress/dist/js/dx.all';
import SfeDashboardComponent from './sfedashboard.component';
import SfeDashboardService from './sfedashboard.svc';
import skillPersonnelFindForm from '../common/skillPersonnelFindForm/skillPersonnelFindForm';
import SfeDashboardDomain from './sfedashboard.domain';

let sfeDashboard = angular.module( 'app.sfedashboard', [
    'ui.router',
    'ui.bootstrap',
    'app.common',
    'grid',
    'dx',
    'ui.bootstrap',
    skillPersonnelFindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.sfedashboard', {
                // abstract: true,
                "url":      '/sfedashboard',
                "template": '<sfedashboard></sfedashboard>'
            } );
    } )
    .directive( 'sfedashboard', SfeDashboardComponent )
    .factory( 'SfeDashboardDomain', SfeDashboardDomain.factory )
    .factory( 'SfeDashboardService', SfeDashboardService.factory )
export default sfeDashboard;
