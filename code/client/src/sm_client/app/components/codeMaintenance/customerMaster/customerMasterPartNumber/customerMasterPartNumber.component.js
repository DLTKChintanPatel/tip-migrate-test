// LINT_TAG 6221ECBC70A4F04E71DE3B77304061AB37D5253D4D928ADF83E1B20294A85116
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
