// LINT_TAG 58C6EFBF9412D67F361649D7FB30A9C3378D77C49792EBD9BE4E419EE4A265C
'use strict';
import template from './customerMasterPartNumber.html!text';
import controller from './customerMasterPartNumber.controller';

let customerMasterPartNumberComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default customerMasterPartNumberComponent;
