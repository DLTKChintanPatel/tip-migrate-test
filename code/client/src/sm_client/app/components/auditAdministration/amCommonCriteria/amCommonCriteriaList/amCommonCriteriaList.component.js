// LINT_TAG 19B31B22CCD520A238C1A9EF36F516FEDA1A4944E13DD07DD3D33FB4526B48F0
'use strict';
import template from './amCommonCriteriaList.html!text';
import controller from './amCommonCriteriaList.controller';

let amCommonCriteriaListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amCommonCriteriaListComponent;
