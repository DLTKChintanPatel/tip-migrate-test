// LINT_TAG 1E1E5979336CA1CB3C7325035FB4F218AF70F297D7A58987E75EC7088357A398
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

let RIInitiation = angular.module('RIInitiationModal', [
	'ui.router','dx','ngSanitize','app.common',
	factoryFindForm.name,
	locationFindForm.name,
	manufacturerFindForm.name,
	infoDrilldownForm.name
])
.directive('riinitiationmodal', RIInitiationComponent)
.factory('RIInitiationService', RIInitiationService.factory);

export default RIInitiation;