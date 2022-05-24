// LINT_TAG 191AD43E83AA0EB45761339D111DC1118725E72FAC369151E287E0DE4D666C90
'use strict';
import template from './partGroup.html-modified.js';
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
