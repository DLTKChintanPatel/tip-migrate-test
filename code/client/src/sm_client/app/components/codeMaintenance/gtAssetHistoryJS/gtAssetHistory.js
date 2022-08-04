// LINT_TAG 4F9B952C0B1861A656E7EDA6AB4FCFD555EFBA553CD3DFD60FDEF3EAAE35CFC9
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import gtgtAssetHistoryComponent from './gtAssetHistory.component';
import gtAssetHistoryService from './gtAssetHistory.svc';
import LocationFindForm from '../../common/locationFindForm/locationFindForm';
// import partNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';
// import ProgramFindForm from '../../common/programFindForm/programFindForm';
import FactoryFindForm from '../../common/factoryFindForm/factoryFindForm';
import ProjectFindForm from '../../common/projectFindForm/projectFindForm';
import SupplierFindForm from '../../common/supplierFindForm/supplierFindForm';
// import ProcessCodeFindForm from '../../common/processCodeFindForm/processCodeFindForm';
import toolTypeFindForm  from '../../common/toolTypeFindForm/toolTypeFindForm';
import stockRoomFindForm  from '../../common/stockRoomFindForm/stockRoomFindForm';
import workCenterFindForm  from '../../common/workCenterFindForm/workCenterFindForm';
// import procedureCodeFindForm  from '../../common/procedureCodeFindForm/procedureCodeFindForm';
import assetStatusFindForm  from '../../common/assetStatusFindForm/assetStatusFindForm';
import stockRoomLocFindForm from '../../common/stockRoomLocFindForm/stockRoomLocFindForm';
import WorkOrderFindForm from '../../common/workOrderFindForm/workOrderFindForm';
import LoginIdFindForm from '../../common/loginIdFindForm/loginIdFindForm';
// import assetNumberFindForm from '../../common/assetNumberFindForm/assetNumberFindForm';

let gtAssetHistory = angular.module( 'app.gtassethistory', [
    'ui.router',
    'ui.bootstrap',
    toolTypeFindForm.name,
    stockRoomFindForm.name,
    workCenterFindForm.name,
    // procedureCodeFindForm.name,
    assetStatusFindForm.name,
    'stockroomlocfindform',
    WorkOrderFindForm.name,
    ProjectFindForm.name,
    LoginIdFindForm.name,
    FactoryFindForm.name,
    SupplierFindForm.name,
    LocationFindForm.name
    // assetNumberFindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.codemaintenance.gtassethistory', {
                //"abstract": true,
                "url":      '/gtassethistory',
                "template": '<gtassethistory></gtassethistory>'
            } );
    } )
    .directive( 'gtassethistory', gtgtAssetHistoryComponent )
    .factory( 'gtAssetHistoryService', gtAssetHistoryService.factory );
export default gtAssetHistory;
