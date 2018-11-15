// LINT_TAG 1724B2E16315BA045C88F14521DA736B6ACCB82CB8B6C2870B8EC822C70146ED
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import amSpecificCriteriaDetailComponent from './amSpecificCriteriaDetail.component';
import amSpecificCriteriaDetailService from './amSpecificCriteriaDetail.svc';
import TipqaUi from '../../../common/tipqaUi/tipqaUi';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';

let AmSpecificCriteriaDetail = angular.module( 'amspecificcriteriadetail', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.amspecificcriteria.amspecificcriteriadetail', {
                "url":      '/amspecificcriteriadetail',
                "template": '<amspecificcriteriadetail></amspecificcriteriadetail>'
            } );
    } )
    .directive( 'amspecificcriteriadetail', amSpecificCriteriaDetailComponent )
    .factory( 'amSpecificCriteriaDetailService', amSpecificCriteriaDetailService.factory );

export default AmSpecificCriteriaDetail;