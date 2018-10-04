// LINT_TAG F00891339CA6E2A07C88C6D4F0809A024EE60D021532A2106526D6A60AAAA5AD
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import subscriptionIdentifierFindFormComponent from './subscriptionIdentifierFindForm.component';

let subscriptionIdentifierFindFormModule = angular.module('subscriptionIdentifierFindForm', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable'
])
.directive('tipsubscriptionidentifierfindform', subscriptionIdentifierFindFormComponent);

export default subscriptionIdentifierFindFormModule;