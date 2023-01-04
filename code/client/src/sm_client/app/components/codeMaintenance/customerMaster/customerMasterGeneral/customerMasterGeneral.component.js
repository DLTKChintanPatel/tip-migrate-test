// LINT_TAG 4176B4F150A762E708BD59D02AE51AD0C18F73F31AE7075DC55CE331B182D2A8
'use strict';
import template from './customerMasterGeneral.html-modified.js';
import controller from './customerMasterGeneral.controller';

let customerMasterGeneralComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default customerMasterGeneralComponent;
