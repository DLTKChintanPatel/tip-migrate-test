// LINT_TAG 2EAA4A188D7745ABC369FBA73A89785BDA82A08886BEDE75363F7D483CA36B04
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import amSpecificCriteriaQueryComponent from './amSpecificCriteriaQuery.component';
import TipqaUi from '../../../common/tipqaui/tipqaUi';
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
