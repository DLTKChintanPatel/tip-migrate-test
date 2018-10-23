// LINT_TAG D8CD088F0919C8585DAF864F1A0EEA1A55BCFBA208BC9150AFCDD98A9E2B4EEB
'use strict';
import template from './partGroupFormView.html!text';
import controller from './partGroupFormView.controller';

let partGroupFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default partGroupFormViewComponent;
