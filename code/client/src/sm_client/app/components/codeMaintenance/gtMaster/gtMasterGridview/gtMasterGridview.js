// LINT_TAG F99385A6AEDC85B29837E1C83AFB6CC1DF5540C904833DEE922215304F7B5224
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

let gtMasterGridView = angular.module('gtMasterGridView', [
	'ui.router','dx','ngSanitize','app.common', 'grid', queryBuilder.name, ContractFindForm.name, CustomerFindForm.name, partNumberFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtmaster.gtmastergridview', {
                url: '/gtmastergridview',
                template: '<gtmastergridview></gtmastergridview>'
            });
    })
.directive('gtmastergridview', gtMasterGridViewComponent)
.factory('gtMasterGridViewService', gtMasterGridViewService.factory);

export default gtMasterGridView;