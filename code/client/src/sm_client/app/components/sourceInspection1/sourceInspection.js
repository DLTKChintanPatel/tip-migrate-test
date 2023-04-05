'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import sourceInspectionComponent from './sourceInspection.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import sourceList from './sourceList/sourceList';
import sourceIdentification from './sourceIdentification/sourceIdentification';
import sourceResult from './sourceResults/sourceResults';
import sourceNcCriteriaSelect from './sourceNcCriteriaSelect/sourceNcCriteriaSelect';
import sourceInspectionDomain from './sourceInspection.domain';
import sourceInspectionService from './sourceInspection.svc';
import infoDrilldownForm from '../common/infoDrilldownForm/infoDrilldownForm';
import 'angular-ui-sortable';
import ManufacturerFindForm from '../common/manufacturerFindForm/manufacturerFindForm';

let sourceInspection = angular.module('app.sourceinspection', [
    'ui.router',
    'ui.bootstrap',
    sourceList.name,
    sourceIdentification.name,
    sourceResult.name,
    sourceNcCriteriaSelect.name,
    infoDrilldownForm.name,
    ManufacturerFindForm.name,
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.sourceinspection', {
                abstract: true,
                url: '/sourceinspection',
                template: '<sourceinspection></sourceinspection>'
            });
    })
.directive('sourceinspection', sourceInspectionComponent)
.factory('sourceinspectiondomain', sourceInspectionDomain.factory)
.factory('sourceinspectionservice', sourceInspectionService.factory);
export default sourceInspection;
