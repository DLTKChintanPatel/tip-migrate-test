// LINT_TAG EA7B87D3A27403277011341750B1737436A86EDB188D25581F8F5F2BBBDE4C54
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