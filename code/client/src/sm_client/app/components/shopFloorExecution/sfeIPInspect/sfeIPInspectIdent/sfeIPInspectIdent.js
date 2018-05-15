'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import ipInspectIdentService from '../../../ipInspect/ipInspectIdent/ipInspectIdent.svc';
import TipqaUi from '../../../common/tipqaUi/tipqaUi';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';
import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import CommodityFindForm from '../../../common/commodityFindForm/commodityFindForm.controller';
import PartGroupFindForm from '../../../common/partGroupFindForm/partGroupFindForm.controller';
import ProductGroupFindForm from '../../../common/productGroupFindForm/productGroupFindForm.controller';
import ProductSubGroupFindForm from '../../../common/productSubGroupFindForm/productSubGroupFindForm.controller';
import ProgramFindForm from '../../../common/programFindForm/programFindForm.controller';
import LoginIdFindForm from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import WorkOrderFindForm from '../../../common/workOrderFindForm/workOrderFindForm.controller';
import WorkCenterFindForm from '../../../common/workCenterFindForm/workCenterFindForm.controller';
import ContractFindForm from '../../../common/contractFindForm/contractFindForm.controller';
import ProjectFindForm from '../../../common/projectFindForm/projectFindForm.controller';
import CustomerFindForm from '../../../common/customerFindForm/customerFindForm.controller';

import controller from '../../../ipInspect/ipInspectIdent/ipInspectIdent.controller';
import template from '../../../ipInspect/ipInspectIdent/ipInspectIdent.html!text';

let ipInspectIdentComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};


let ipInspectIdent = angular.module('sfeipinspectident', [
	'ui.router','dx','ngSanitize','app.common', 'grid', 'programfindform', 'loginidfindform',
    'partnumberfindform', 'commodityfindform', 'partgroupfindform', 'productgroupfindform',
    'productsubgroupfindform', 'customerfindform', 'workorderfindform', 'workcenterfindform',
    'projectfindform', 'contractfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution.sfeipinspect.sfeipinspectident', {
                url: '/sfeipinspectident',
                template: '<sfeipinspectident></sfeipinspectident>'
            });
    })
.directive('sfeipinspectident', ipInspectIdentComponent)
.factory('ipInspectIdentService', ipInspectIdentService.factory);

export default ipInspectIdent;