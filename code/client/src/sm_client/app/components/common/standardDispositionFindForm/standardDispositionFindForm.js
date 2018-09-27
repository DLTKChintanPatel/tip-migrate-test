// LINT_TAG 288F72C9FAF7288548A79F183FC23896665E3A1859F801865C3E9F4A6327C7BC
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