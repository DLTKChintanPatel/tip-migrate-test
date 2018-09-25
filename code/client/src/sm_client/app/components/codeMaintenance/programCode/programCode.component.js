// LINT_TAG 897467B60A913813AB7D17CC9F365CDA8C813C48835F6A24EEAC1DF834FF209
'use strict';
import template from './programCode.html!text';
import controller from './programCode.controller';

let programCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default programCodeComponent;