'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import sfeClockComponent from './sfeClock.component';
import NonconformanceFindForm from '../nonconformanceFindForm/nonconformanceFindForm';
import TwoPaneForm from '../twoPaneForm/twoPaneForm';
 

let sfeClockModule = angular.module('sfeclock', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'nonconformancefindform',
    'twopaneform'
])
.directive('tipsfeclock', sfeClockComponent);

export default sfeClockModule;