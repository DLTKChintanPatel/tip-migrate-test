'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import pmrCorrectiveActionComponent from './pmrCorrectiveAction.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import pmrCorrectiveActionService from './pmrCorrectiveAction.svc';
import 'angular-ui-sortable';
import Grid from '../../grid/grid';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaui/tipqaUi';

let pmrCorrectiveAction = angular.module('pmrCorrectiveAction', [
	'ui.router','dx','ngSanitize','app.common','ui.sortable','adminuidrawer','tipqauicomponent'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.processmonthlyresults.pmrcorrectiveaction', {
                url: '/pmrcorrectiveaction',
                template: '<pmrcorrectiveaction></pmrcorrectiveaction>'
            });
    })
.directive('pmrcorrectiveaction', pmrCorrectiveActionComponent)
.factory('pmrCorrectiveActionService', pmrCorrectiveActionService.factory);

export default pmrCorrectiveAction;
