// LINT_TAG 46FEBCF4CC7191DDA9BE3A4650ED35C4A918ED8728B4A1A8119CC7753AADFFB6
'use strict';
import template from './repairOrderFormView.html!text';
import controller from './repairOrderFormView.controller';

let repairOrderFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default repairOrderFormViewComponent;