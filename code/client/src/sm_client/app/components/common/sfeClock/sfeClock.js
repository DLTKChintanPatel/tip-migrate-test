// LINT_TAG F31F53A0467CC1052B29483E77D529FD164B1CFBE80926512B4932B151C9772D
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import sfeClockComponent from './sfeClock.component';
import NonconformanceFindForm from '../nonconformanceFindForm/nonconformanceFindForm';
import TwoPaneForm from '../twoPaneForm/twoPaneForm';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';

let sfeClockModule = angular.module('sfeclock', [
    'ui.router', 'dx', 'ui.bootstrap', 'app.common', 'ui.sortable', 'grid', 'nonconformancefindform',
    'twopaneform', messageDialogBox.name
])
    .directive('tipsfeclock', sfeClockComponent);

export default sfeClockModule;