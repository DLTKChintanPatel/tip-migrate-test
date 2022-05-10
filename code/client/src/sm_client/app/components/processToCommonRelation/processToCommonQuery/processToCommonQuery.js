'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import processToCommonQueryComponent from './processToCommonQuery.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import processToCommonQueryService from './processToCommonQuery.svc';
import 'angular-ui-sortable';
import Grid from '../../grid/grid';
// import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
// import TipqaUi from '../../common/tipqaui/tipqaUi';

let processToCommonQuery = angular.module( 'processtocommonquery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'ui.sortable'
    // 'adminuidrawer','tipqauicomponent'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.processtocommonrelation.processtocommonquery', {
                "url":      '/processtocommonquery',
                "template": '<processtocommonquery></processtocommonquery>',
                params: {
                    accessType : null, 
                },
            } );
    } )
    .directive( 'processtocommonquery', processToCommonQueryComponent )
    .factory( 'processToCommonQueryService', processToCommonQueryService.factory );

export default processToCommonQuery;