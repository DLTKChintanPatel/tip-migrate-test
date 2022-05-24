// LINT_TAG E4F603A259571F4723135CB74216846BCA2F260C8729613678BD51C8B18FEC22
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import riSkipLotGeneralQueryComponent from './riSkipLotGeneralQuery.component';
import riSkipLotGeneralQueryService from './riSkipLotGeneralQuery.svc';
import PartGroupFindForm from '../../../common/partGroupFindForm/partGroupFindForm';

let riSkipLotGeneralQuery = angular.module('riSkipLotGeneralQuery', [
	'ui.router','dx','ngSanitize','app.common',PartGroupFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riskiplotgeneral.riskiplotgeneralquery', {
                url: '/riskiplotgeneralquery',
                template: '<riskiplotgeneralquery></riskiplotgeneralquery>'
            });
    })
.directive('riskiplotgeneralquery', riSkipLotGeneralQueryComponent)
.factory('riSkipLotGeneralQueryService', riSkipLotGeneralQueryService.factory);

export default riSkipLotGeneralQuery;
