// LINT_TAG 716D43510606D25F174800A1713C13E4D8C874B97F240896E322E63F8904BF47
'use strict';
import template from './customerMaster.html!text';
import controller from './customerMaster.controller';

let customerMasterComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default customerMasterComponent;