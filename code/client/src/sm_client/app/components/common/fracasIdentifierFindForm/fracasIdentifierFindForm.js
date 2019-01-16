// LINT_TAG 3DC42A6139694E64505626F9DA51A5573011B58809194F9E48ADA32B154BE472
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import fracasIdentifierFindFormComponent from './fracasIdentifierFindForm.component';

let fracasIdentifierFindFormModule = angular.module('fracasidentifierfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
.directive('tipfracasidentifierfindform', fracasIdentifierFindFormComponent);

export default fracasIdentifierFindFormModule;