// LINT_TAG 64424E4AAD543F5B00C68A659DC1F2248D1F29EF92ECBB0D4E1B9BD06955662C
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