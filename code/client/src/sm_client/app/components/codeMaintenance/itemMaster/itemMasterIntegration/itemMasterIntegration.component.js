// LINT_TAG 27CD53E7D22B09299116836AF7164A56C81C698A25BCCCC7ED0E0E63CC0DDFC6
'use strict';
import template from './itemMasterIntegration.html!text';
import controller from './itemMasterIntegration.controller';

let itemMasterIntegrationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default itemMasterIntegrationComponent;
