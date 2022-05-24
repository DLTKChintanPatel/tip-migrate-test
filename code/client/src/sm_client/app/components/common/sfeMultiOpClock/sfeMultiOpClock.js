// LINT_TAG F31F53A0467CC1052B29483E77D529FD164B1CFBE80926512B4932B151C9772D
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import sfeMultiOpClockComponent from './sfeMultiOpClock.component';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';

let sfeMultiOpClock = angular.module('sfemultiopclock', [
    'ui.router', 'dx', 'ui.bootstrap', 'app.common', 'ui.sortable', 'grid', messageDialogBox.name
]).directive('tipsfemultiopclock', sfeMultiOpClockComponent);

export default sfeMultiOpClock;