// LINT_TAG 4C9C2F7E17DDC2B6D06F1A22D0118BB8D2689EFFA6D19C5FCD0723B8FAC44F2E
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import RIInitiationComponent from './RIInitiation.component';
import RIInitiationService from './RIInitiation.svc';
import factoryFindForm from '../../../common/factoryFindForm/factoryFindForm';
import locationFindForm from '../../../common/locationFindForm/locationFindForm';
import manufacturerFindForm from '../../../common/manufacturerFindForm/manufacturerFindForm';
import infoDrilldownForm from '../../../common/infoDrilldownForm/infoDrilldownForm';
import tipqauicomponent from '../../../common/tipqaui/tipqaUi';

let RIInitiation = angular.module('RIInitiationModal', [
	'ui.router','dx','ngSanitize','app.common',
	factoryFindForm.name,
	locationFindForm.name,
	manufacturerFindForm.name,
	infoDrilldownForm.name,
	tipqauicomponent.name
])
.directive('riinitiationmodal', RIInitiationComponent)
.factory('RIInitiationService', RIInitiationService.factory);

export default RIInitiation;