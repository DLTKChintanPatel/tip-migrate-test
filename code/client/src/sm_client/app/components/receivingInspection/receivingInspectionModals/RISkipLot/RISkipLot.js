// LINT_TAG E0219C8DBACF50F1CBCEE78695A620CB336E524EAE1916A7C6723C3097EDD547
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import RISkipLotComponent from './RISkipLot.component';
import RISkipLotService from './RISkipLot.svc';
import tipqauicomponent from '../../../common/tipqaui/tipqaUi';

let RISkipLot = angular.module('RISkipLotModal', [
	'ui.router','dx','ngSanitize','app.common',
	tipqauicomponent.name
])
.directive('riskiplotmodal', RISkipLotComponent)
.factory('RISkipLotService', RISkipLotService.factory);

export default RISkipLot;