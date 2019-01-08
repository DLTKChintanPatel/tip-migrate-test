// LINT_TAG 7FEC9EF12DF6F5A31A5C25D159FD069B00A097E86E0918C65EC940A34199F467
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
