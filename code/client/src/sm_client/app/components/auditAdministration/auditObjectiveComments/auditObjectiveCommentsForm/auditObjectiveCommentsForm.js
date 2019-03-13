// LINT_TAG 7B2EEB02FA72EBAE7CFC68F4522B72D6ED02C18290B958E3C1E7F2B7D7CB67A0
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