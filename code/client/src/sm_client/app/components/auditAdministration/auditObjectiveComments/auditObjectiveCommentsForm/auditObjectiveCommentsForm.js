// LINT_TAG A87E0F8B73AFC217784D5AD7D2EC5C89A91A6EAC1EF9F58431654374C849A214
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import auditObjectiveCommentsFormComponent from './auditObjectiveCommentsForm.component';

import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import auditObjectiveCommentsFormService from './auditObjectiveCommentsForm.svc';

import 'angular-ui-sortable';

let auditObjectiveCommentsForm = angular.module( 'auditobjectivecommentsform', [
    'ui.router', 'ui.bootstrap', 'dx','ngSanitize', 'app.common', 'ui.sortable'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.auditobjectivecomments.auditobjectivecommentsform', {
                "url":      '/auditobjectivecommentsform',
                "template": '<auditobjectivecommentsform></auditobjectivecommentsform>'
            } );
    } )
    .directive( 'auditobjectivecommentsform', auditObjectiveCommentsFormComponent )
    .factory( 'auditObjectiveCommentsFormService', auditObjectiveCommentsFormService.factory );
export default auditObjectiveCommentsForm;