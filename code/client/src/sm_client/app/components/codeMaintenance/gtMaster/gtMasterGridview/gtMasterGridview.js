// LINT_TAG 520F284F9957547B1CF0BBF3046A0EDF4C8901B47628ADA961E8292C14F1CA69
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import gtMasterGridViewComponent from './gtMasterGridView.component';
import gtMasterGridViewService from './gtMasterGridview.svc';
import queryBuilder from "../../../common/queryBuilder/queryBuilder";
import ContractFindForm from '../../../common/contractFindForm/contractFindForm';
import CustomerFindForm from '../../../common/customerFindForm/customerFindForm';
import partNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';
import assetFamilyFindForm from '../../../common/assetFamilyFindForm/assetFamilyFindForm';

let gtMasterGridView = angular.module('gtMasterGridView', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', queryBuilder.name, ContractFindForm.name, CustomerFindForm.name, partNumberFindForm.name, assetFamilyFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtmaster.gtmastergridview', {
                "url":      '/gtmastergridview',
                "template": '<gtmastergridview></gtmastergridview>'
            });
    })
    .directive('gtmastergridview', gtMasterGridViewComponent)
    .factory('gtMasterGridViewService', gtMasterGridViewService.factory);

export default gtMasterGridView;