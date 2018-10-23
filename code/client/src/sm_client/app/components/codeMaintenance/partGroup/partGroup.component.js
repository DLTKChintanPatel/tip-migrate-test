// LINT_TAG 457A745C5D9E427103E233A4C748E42EFD1C7F68A44D848589CE33E3AEC26BEA
'use strict';
import template from './partGroup.html!text';
import controller from './partGroup.controller';

let partGroupComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default partGroupComponent;
