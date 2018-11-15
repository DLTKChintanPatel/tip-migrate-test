// LINT_TAG E223C7654E6411C95726921333D778FDFF82ADAF721EB4C69F36D317847F19E8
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