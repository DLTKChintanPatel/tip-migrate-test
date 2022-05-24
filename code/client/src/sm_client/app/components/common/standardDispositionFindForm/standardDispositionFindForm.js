// LINT_TAG A417765E541778AC92047539B1870AA3A3ACE2C6CD0CB76B7A7CF0235D6862D6
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import standardDispositionFindFormComponent from './standardDispositionFindForm.component';
import TipqaUi from '../../common/tipqaui/tipqaUi';

let standardDispositionFindFormModule = angular.module('standarddispositionfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
.directive('tipstddispositionfindform', standardDispositionFindFormComponent);

export default standardDispositionFindFormModule;