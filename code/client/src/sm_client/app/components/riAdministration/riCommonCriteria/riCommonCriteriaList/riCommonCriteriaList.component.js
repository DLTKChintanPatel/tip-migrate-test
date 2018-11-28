'use strict';
import template from './riCommonCriteriaList.html!text';
import controller from './riCommonCriteriaList.controller';

let riCommonCriteriaListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riCommonCriteriaListComponent;
