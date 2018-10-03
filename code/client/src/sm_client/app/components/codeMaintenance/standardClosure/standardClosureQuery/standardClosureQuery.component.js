// LINT_TAG 6F09507C21C5CA72A4CB7C9D9110A9AC54006F60BC9CA29C2FC043B5F5147B37
'use strict';
import template from './standardClosureQuery.html!text';
import controller from './standardClosureQuery.controller';

let standardClosureQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default standardClosureQueryComponent;
