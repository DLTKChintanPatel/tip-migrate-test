// LINT_TAG BD0E4483400AFD3EC83C43429FD0FEA41CE7A7EC87E024436F69DEE12CC60562
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import assetRepairFormViewComponent from './assetRepairFormView.component';
import assetRepairFormViewService from './assetRepairFormView.svc';
import loginIdFindFormModule from '../../../common/loginIdFindForm/loginIdFindForm';
import workOrderFindFormModule from '../../../common/workOrderFindForm/workOrderFindForm';
import caCategoryFindFormModule from '../../../common/caCategoryFindForm/caCategoryFindForm';
import poNumberFindFormModule from '../../../common/poNumberFindForm/poNumberFindForm';
import assetNumberFindFormModule from '../../../common/assetNumberFindForm/assetNumberFindForm';

let assetRepairFormView = angular.module('assetRepairFormView', [
    'ui.router','dx','ngSanitize','app.common', 'grid',
    loginIdFindFormModule.name,workOrderFindFormModule.name,caCategoryFindFormModule.name, poNumberFindFormModule.name, assetNumberFindFormModule.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.assetrepair.assetrepairformview', {
                url: '/assetrepairformview',
                template: '<assetrepairformview></assetrepairformview>'
            });
    })
.directive('assetrepairformview', assetRepairFormViewComponent)
.factory('assetRepairFormViewService', assetRepairFormViewService.factory);

export default assetRepairFormView;
