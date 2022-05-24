'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import smPartCertificationComponent from './smPartCertification.component';
import smPartCertificationService from './smPartCertification.svc';

let smPartCertification = angular.module('smPartCertification', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.suppliermaster.smpartcertification', {
                url: '/smpartcertification',
                template: '<smpartcertification></smpartcertification>'
            });
    })
.directive('smpartcertification', smPartCertificationComponent)
.factory('smPartCertificationService', smPartCertificationService.factory);

export default smPartCertification;