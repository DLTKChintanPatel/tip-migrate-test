// LINT_TAG 49BE66B23CCF0883FB32DC064ECCC51F4407E49E043F630240453696D32620D8
'use strict';
import template from './procedureCodeQuery.html!text';
import controller from './procedureCodeQuery.controller';

let procedureCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default procedureCodeQueryComponent;
