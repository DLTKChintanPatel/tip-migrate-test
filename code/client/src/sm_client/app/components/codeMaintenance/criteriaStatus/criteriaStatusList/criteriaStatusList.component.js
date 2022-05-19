// LINT_TAG EFBEA8487CDCF622B353BE46E6FC89A1DB3E36E0C15C7DAE4F9EAFD8A52B70C5
'use strict';
import template from './criteriaStatusList.html-modified.js';
import controller from './criteriaStatusList.controller';

let criteriaStatusListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default criteriaStatusListComponent;
