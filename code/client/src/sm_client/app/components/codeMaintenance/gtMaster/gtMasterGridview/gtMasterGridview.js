// LINT_TAG 1E7783396883E0559F5B3BA5074BAB8AB8657BF305C2807DED68C48CF7984F11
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
                "url":    '/gtmastergridview',
                "params": {
                    "refreshData": null,
                },
                "template": '<gtmastergridview></gtmastergridview>'
            });
    })
    .directive('gtmastergridview', gtMasterGridViewComponent)
    .factory('gtMasterGridViewService', gtMasterGridViewService.factory);

export default gtMasterGridView;