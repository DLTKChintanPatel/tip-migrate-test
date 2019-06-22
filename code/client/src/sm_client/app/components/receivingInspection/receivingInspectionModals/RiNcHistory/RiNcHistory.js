// LINT_TAG 13C15835D7B6D583D6B3D9E3C9ABB5BC99D45FE44F82D077E1CAFC6012C50039
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import RiNcHistoryComponent from './RiNcHistory.component';
import RiNcHistoryService from './RiNcHistory.svc';

let RiNcHistory = angular.module('RiNcHistoryModal', [
	'ui.router','dx','ngSanitize','app.common','grid'
])
.directive('rinchistorymodal', RiNcHistoryComponent)
.factory('RiNcHistoryService', RiNcHistoryService.factory);

export default RiNcHistory;