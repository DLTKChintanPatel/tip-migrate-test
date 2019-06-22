// LINT_TAG 171314EDB34366F237FFF8F450739EB82F84533EEBCEC66968B0F2A1E53A578F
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