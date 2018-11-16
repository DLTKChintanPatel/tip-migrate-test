// LINT_TAG C8176E83152E5F408A8F31C18D59FAEBB350BD957BE66CD8C1C079C328551151
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import amCommonCriteriaQueryComponent from './amCommonCriteriaQuery.component';
import TipqaUi from '../../../common/tipqaUi/tipqaUi';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';

let AmCommonCriteriaQuery = angular.module( 'amcommoncriteriaquery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.amcommoncriteria.amcommoncriteriaquery', {
                "url":      '/amcommoncriteriaquery',
                "template": '<amcommoncriteriaquery></amcommoncriteriaquery>',
                params: {
                    accessType : null, 
                },
            } );
    } )
    .directive('amcommoncriteriaquery', amCommonCriteriaQueryComponent)

export default AmCommonCriteriaQuery;