// LINT_TAG EA17F44EDDADC5211C78646EDC7937311BD55D3D027B17B4E5768A219FD453F6
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import ipInspectIdentComponent from './ipInspectIdent.component';
import ipInspectIdentService from './ipInspectIdent.service';
import TipqaUi from '../../common/tipqaui/tipqaUi';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import PartNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';
import CommodityFindForm from '../../common/commodityFindForm/commodityFindForm';
import PartGroupFindForm from '../../common/partGroupFindForm/partGroupFindForm';
import ProductGroupFindForm from '../../common/productGroupFindForm/productGroupFindForm';
import ProductSubGroupFindForm from '../../common/productSubGroupFindForm/productSubGroupFindForm';
import ProgramFindForm from '../../common/programFindForm/programFindForm';
import LoginIdFindForm from '../../common/loginIdFindForm/loginIdFindForm';
import WorkOrderFindForm from '../../common/workOrderFindForm/workOrderFindForm';
import WorkCenterFindForm from '../../common/workCenterFind/workCenterFind';
import ContractFindForm from '../../common/contractFindForm/contractFindForm';
import ProjectFindForm from '../../common/projectFindForm/projectFindForm';
import CustomerFindForm from '../../common/customerFindForm/customerFindForm';
import alternatePartFindForm from '../../common/alternatePartFindForm/alternatePartFindForm';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import dataSegmentFindForm from '../../common/dataSegmentFindForm/dataSegmentFindForm';
import partCriticalityFindForm from '../../common/partCriticalityFindForm/partCriticalityFindForm';
import fracasIdentifierFindForm from '../../common/fracasIdentifierFindForm/fracasIdentifierFindForm';

let IpInspectIdent = angular.module( 'ipinspectident', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'programfindform', 'loginidfindform',
    'partnumberfindform', 'commodityfindform', 'partgroupfindform', 'productgroupfindform',
    'productsubgroupfindform', 'customerfindform', 'workorderfindform', WorkCenterFindForm.name,
    'projectfindform', 'contractfindform', infoDrilldownForm.name, 'datasegmentfindform',
    alternatePartFindForm.name, fracasIdentifierFindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.ipinspect.ipinspectident', {
                "url":      '/ipinspectident',
                "template": '<ipinspectident></ipinspectident>'
            } );
    } )
    .directive( 'ipinspectident', ipInspectIdentComponent )
    .factory( 'ipInspectIdentService', ipInspectIdentService.factory );

export default IpInspectIdent;
