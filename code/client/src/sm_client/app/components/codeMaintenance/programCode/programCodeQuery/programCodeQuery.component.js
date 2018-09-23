// LINT_TAG 20CD43E17F6A279040C031B43A58B4691F3E7D2EF6DF6D60EBA08CB96765239E
'use strict';
import template from './programCodeQuery.html!text';
import controller from './programCodeQuery.controller';

let programCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default programCodeQueryComponent;
