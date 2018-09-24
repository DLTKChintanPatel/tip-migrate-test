// LINT_TAG D8B90A7D37D5F6737B6AAEB57258D632CA5FAF1BCDEBECE4A7656D89C526124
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