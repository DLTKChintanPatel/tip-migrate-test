// LINT_TAG FD1A9483A271B924D1CD53DFB4F0BD68B838D2758A27087ABBB7191837B9FEE6
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import dmDocumentFindFormComponent from './dmDocumentFindForm.component';

let dmDocumentFindFormModule = angular.module('dmtemplatefindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable'
])
    .directive('tipdmtemplatefindform', dmDocumentFindFormComponent);

export default dmDocumentFindFormModule;