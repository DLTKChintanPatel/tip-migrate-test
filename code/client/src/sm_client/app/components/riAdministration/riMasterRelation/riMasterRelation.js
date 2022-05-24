// LINT_TAG 26F91D1BECE91C25769314B457AA945FF8312EC60DCFE93711769FB17E28ABB4
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import riMasterRelationComponent from './riMasterRelation.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import riMasterRelationService from './riMasterRelation.svc';
import riMasterRelationQuery from './riMasterRelationQuery/riMasterRelationQuery';
import riMasterRelationList from './riMasterRelationList/riMasterRelationList';
import riMasterRelationSkipLot from './riMasterRelationSkipLot/riMasterRelationSkipLot';
import riMasterRelationFirstReceipt from './riMasterRelationFirstReceipt/riMasterRelationFirstReceipt';
import riMasterRelationSampling from './riMasterRelationSampling/riMasterRelationSampling';
import riMasterRelationDomain from './riMasterRelation.domain';
import partNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm'
import  manufacturerFindForm from '../../common/manufacturerFindForm/manufacturerFindForm';
import  partFamilyFindForm  from '../../common/partFamilyFindForm/partFamilyFindForm';
import supplierFindForm  from '../../common/supplierFindForm/supplierFindForm';





import 'angular-ui-sortable';

let riMasterRelation = angular.module('app.rimasterrelation', [
    'ui.router',
    'ui.bootstrap',
    riMasterRelationQuery.name,
    riMasterRelationList.name,
    riMasterRelationSkipLot.name,
    riMasterRelationFirstReceipt.name,
    riMasterRelationSampling.name,
    'partnumberfindform',
    'manufacturerfindform',
    'partFamilyfindform',
    'supplierfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rimasterrelation', {
                abstract: true,
                url: '/rimasterrelation',
                template: '<rimasterrelation></rimasterrelation>'
            });
    })
.directive('rimasterrelation', riMasterRelationComponent)
.factory('rimasterrelationdomain', riMasterRelationDomain.factory)
.factory('rimasterrelationservice', riMasterRelationService.factory);
export default riMasterRelation;