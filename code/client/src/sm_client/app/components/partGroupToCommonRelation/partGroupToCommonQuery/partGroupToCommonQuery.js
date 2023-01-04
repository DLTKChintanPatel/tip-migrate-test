'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import partGroupToCommonQueryComponent from './partGroupToCommonQuery.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import partGroupToCommonQueryService from './partGroupToCommonQuery.svc';
import 'angular-ui-sortable';
import Grid from '../../grid/grid';
// import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
// import TipqaUi from '../../common/tipqaui/tipqaUi';

let partGroupToCommonQuery = angular.module( 'partgrouptocommonquery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'ui.sortable'
    // 'adminuidrawer','tipqauicomponent'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.partgrouptocommonrelation.partgrouptocommonquery', {
                "url":      '/partgrouptocommonquery',
                "template": '<partgrouptocommonquery></partgrouptocommonquery>',
                params: {
                    accessType : null, 
                },
            } );
    } )
    .directive( 'partgrouptocommonquery', partGroupToCommonQueryComponent )
    .factory( 'partGroupToCommonQueryService', partGroupToCommonQueryService.factory );

export default partGroupToCommonQuery;