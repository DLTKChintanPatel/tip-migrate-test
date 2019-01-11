// LINT_TAG 445200163C9C18B43EA9E1F00902AB6230B749A4C12D15B3CD69001F234BC960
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