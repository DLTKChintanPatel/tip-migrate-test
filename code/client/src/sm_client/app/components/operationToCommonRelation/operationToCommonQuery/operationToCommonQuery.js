// LINT_TAG AC1D7E2CE5D80D4E528357FA19353FD757D64918B8EB3CDF3C8F097EAC0294E
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import operationToCommonQueryComponent from './operationToCommonQuery.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import operationToCommonQueryService from './operationToCommonQuery.svc';
import 'angular-ui-sortable';
import Grid from '../../grid/grid';
import operationFindForm from '../../common/operationFindForm/operationFindForm';
// import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
// import TipqaUi from '../../common/tipqaui/tipqaUi';

let operationToCommonQuery = angular.module( 'operationtocommonquery', [
    'ui.router',
    'dx', 'ngSanitize',
    'app.common', 'ui.sortable',
    operationFindForm.name
    // 'adminuidrawer','tipqauicomponent'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.operationtocommonrelation.operationtocommonquery', {
                "url":      '/operationtocommonquery',
                "template": '<operationtocommonquery></operationtocommonquery>',
                params: {
                    accessType : null, 
                },
            } );
    } )
    .directive( 'operationtocommonquery', operationToCommonQueryComponent )
    .factory( 'operationToCommonQueryService', operationToCommonQueryService.factory );

export default operationToCommonQuery;