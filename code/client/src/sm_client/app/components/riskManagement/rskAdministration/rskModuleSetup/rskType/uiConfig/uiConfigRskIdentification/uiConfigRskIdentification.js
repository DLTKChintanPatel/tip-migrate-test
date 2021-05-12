// LINT_TAG C8458D76417BBD105C5FADBC7153752865FB20A3008A93C6713CF1B87938DA15
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../../../../../grid/grid';
//import rskIdentificationService from '../../../../../rskIdentification/rskIdentification.svc';
import TipAdminUIDrawer from '../../../../../../common/adminUiDrawer/adminUiDrawer';
import ReassigneeFindForm from '../../../../../../common/reassigneeFindForm/reassigneeFindForm';
import TipqaUi from '../../../../../../common/tipqaUi/tipqaUi';
import SupplierFindForm from '../../../../../../common/supplierFindForm/supplierFindForm';
import PartNumberFindForm from '../../../../../../common/partNumberFindForm/partNumberFindForm';
import PoNumberFindForm from '../../../../../../common/poNumberFindForm/poNumberFindForm';
import ProgramFindForm from '../../../../../../common/programFindForm/programFindForm';
import ProjectFindForm from '../../../../../../common/projectFindForm/projectFindForm';
import FactoryFindForm from '../../../../../../common/factoryFindForm/factoryFindForm';
import LocationFindForm from '../../../../../../common/locationFindForm/locationFindForm';
import ZoomMemoForm from '../../../../../../common/zoomMemoForm/zoomMemoForm';
import infoDrilldownForm from '../../../../../../common/infoDrilldownForm/infoDrilldownForm';
import template from '../../../../../rskIdentification/rskIdentification.html!text';
import controller from '../../../../../rskIdentification/rskIdentification.controller';

let rskTypeUiConfigRskIdentificationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

let rskIdentification = angular.module('rskTypeUiConfigRskIdentification', [
    'ui.router','dx','ngSanitize','app.common', 'grid','reassigneefindform','supplierfindform','partnumberfindform',
    'ponumberfindform', 'programfindform', 'projectfindform', 'factoryfindform', 'zoommemoform', 'locationfindform',
    'infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rsktype.rsktypeuiconfig.rskidentification', {
                url: '/rskidentification',
                template: '<rskidentification></rskidentification>',
                params: {
                    rskParams : null,
                    rskType : null,   //Used on create of new CA
                    amIdentificationParams: null,
                    rsksn : null,
                },
            });
    })
.directive('rsktypeuiconfigrskidentification', rskTypeUiConfigRskIdentificationComponent)
.factory('rskIdentificationService', rskIdentificationService.factory);

export default rskIdentification;