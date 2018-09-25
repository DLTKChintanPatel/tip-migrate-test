// LINT_TAG 9FF600D30C3DF0C7FE0C59F80A2037894BEC79E8A41CEB05C9156F0E5267CB1B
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