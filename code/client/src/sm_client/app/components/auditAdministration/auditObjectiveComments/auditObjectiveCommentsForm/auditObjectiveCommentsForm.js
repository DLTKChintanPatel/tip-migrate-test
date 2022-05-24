// LINT_TAG 38995F6D7A55D08A755932D60F4422A1F3F6B99D3003A91B3BE73A227A42D42B
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import auditObjectiveCommentsFormComponent from './auditObjectiveCommentsForm.component';

import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import auditObjectiveCommentsFormService from './auditObjectiveCommentsForm.svc';

import 'angular-ui-sortable';

let auditObjectiveCommentsForm = angular.module('auditobjectivecommentsform', [
    'ui.router', 'ui.bootstrap', 'dx', 'ngSanitize', 'app.common', 'ui.sortable'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.auditobjectivecomments.auditobjectivecommentsform', {
                "url": '/auditobjectivecommentsform',
                "template": '<auditobjectivecommentsform></auditobjectivecommentsform>',
                "params": {
                    isNew: null
                }
            });
    })
    .directive('auditobjectivecommentsform', auditObjectiveCommentsFormComponent)
    .factory('auditObjectiveCommentsFormService', auditObjectiveCommentsFormService.factory);
export default auditObjectiveCommentsForm;