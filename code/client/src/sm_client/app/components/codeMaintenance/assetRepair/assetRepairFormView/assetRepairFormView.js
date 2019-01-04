// LINT_TAG 4A4CA28D213894AE646BD887DB9121E9A3C6281B40DB5A02807C6DF92C6A0E8D
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import assetRepairFormViewComponent from './assetRepairFormView.component';
import assetRepairFormViewService from './assetRepairFormView.svc';
import loginIdFindFormModule from '../../../common/loginIdFindForm/loginIdFindForm';
import workOrderFindFormModule from '../../../common/workOrderFindForm/workOrderFindForm';
import caCategoryFindFormModule from '../../../common/caCategoryFindForm/caCategoryFindForm';

let assetRepairFormView = angular.module('assetRepairFormView', [
    'ui.router','dx','ngSanitize','app.common', 'grid',
    loginIdFindFormModule.name,workOrderFindFormModule.name,caCategoryFindFormModule.name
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
