// LINT_TAG C61B02EBEB97D348998F5B8CEE35604CB84AF60CDD56AD1DAF9558291C5A5A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import standardDispositionFindFormComponent from './standardDispositionFindForm.component';
import TipqaUi from '../../common/tipqaUi/tipqaUi';

let standardDispositionFindFormModule = angular.module('standarddispositionfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
.directive('tipstddispositionfindform', standardDispositionFindFormComponent);

export default standardDispositionFindFormModule;