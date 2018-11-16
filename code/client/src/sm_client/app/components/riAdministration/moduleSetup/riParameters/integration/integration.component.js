// LINT_TAG 859FE7EB3977959CB63CEA69477F69154B1C781D051C0242797437D5B93FC522
'use strict';
import template from './integration.html!text';
import controller from './integration.controller';

let integrationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default integrationComponent;
