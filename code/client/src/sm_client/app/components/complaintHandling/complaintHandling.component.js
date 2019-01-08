// LINT_TAG BFB9E256A31D6424E1F077BC59B15B032B41C578094853C90A5CF70F5675E5FF
'use strict';
import template from './complaintHandling.html!text';
import controller from './complaintHandlingState.controller';

let complaintHandlingComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default complaintHandlingComponent;