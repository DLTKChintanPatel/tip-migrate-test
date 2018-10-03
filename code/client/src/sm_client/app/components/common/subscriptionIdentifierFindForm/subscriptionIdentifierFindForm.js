// LINT_TAG E3C17B9306A82ED0AA608C3B898E00A60523D8027EBB7155691A855EC55C49D9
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