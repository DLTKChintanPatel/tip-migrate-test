// LINT_TAG 6B35F05D1C8A4FBBA290FCDE15006CC7A463C0756F2EC484E5CB846F6BDD150
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import amSpecificCriteriaQueryComponent from './amSpecificCriteriaQuery.component';
import TipqaUi from '../../../common/tipqaUi/tipqaUi';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';
import AuditTypeFindForm from '../../../common/auditTypeFindForm/auditTypeFindForm';

let AmSpecificCriteriaQuery = angular.module( 'amspecificcriteriaquery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', AuditTypeFindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.amspecificcriteria.amspecificcriteriaquery', {
                "url":      '/amspecificcriteriaquery',
                "template": '<amspecificcriteriaquery></amspecificcriteriaquery>',
                params: {
                    accessType : null, 
                },
            } );
    } )
    .directive('amspecificcriteriaquery', amSpecificCriteriaQueryComponent)

export default AmSpecificCriteriaQuery;
