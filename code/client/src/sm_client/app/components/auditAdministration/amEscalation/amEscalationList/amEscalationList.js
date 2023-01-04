// LINT_TAG A812BF25EDC5CA24E68703428446E43A06654E8F3FCB4036736411B250F1C5A0
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import amEscalationListComponent from './amEscalationList.component';
import amEscalationListService from './amEscalationList.svc';

import 'angular-ui-sortable';

let amEscalationList = angular.module('amescalationlist', [
    'ui.router', 'ui.bootstrap', 'dx', 'ngSanitize', 'app.common', 'ui.sortable'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.amescalation.amescalationlist', {
                "url": '/amescalationlist',
                "template": '<amescalationlist></amescalationlist>'
            });
    })
    .directive('amescalationlist', amEscalationListComponent)
    .factory('amEscalationListService', amEscalationListService.factory);
export default amEscalationList;