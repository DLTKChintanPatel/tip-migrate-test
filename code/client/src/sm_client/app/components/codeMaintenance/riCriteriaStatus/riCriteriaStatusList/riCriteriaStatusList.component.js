// LINT_TAG 2A3E95229E4447166C8E299D25514DB7D098C5FC26C5299D3D058B78356C3CB8
'use strict';
import template from './riCriteriaStatusList.html!text';
import controller from './riCriteriaStatusList.controller';

let riCriteriaStatusListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riCriteriaStatusListComponent;
