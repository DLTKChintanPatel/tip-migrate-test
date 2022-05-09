// LINT_TAG A7DCC2477E66D42516C13DF19FA3618DBABC3A92B1DE6D0AF14CE71F8E5D9D04
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import subscriptionIdentifierFindFormComponent from './subscriptionIdentifierFindForm.component';

let subscriptionIdentifierFindFormModule = angular.module('subscriptionIdentifierFindForm', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable'
])
.directive('tipsubscriptionidentifierfindform', subscriptionIdentifierFindFormComponent);

export default subscriptionIdentifierFindFormModule;