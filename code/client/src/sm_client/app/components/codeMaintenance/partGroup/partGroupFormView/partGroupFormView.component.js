// LINT_TAG 35A934AD46C25F89B297324E1DA34BEA5A0BF81E5953FF6C3A520EFD7C3076CD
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
