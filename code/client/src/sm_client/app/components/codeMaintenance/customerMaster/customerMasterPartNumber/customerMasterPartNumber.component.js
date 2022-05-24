// LINT_TAG 71C01BE4353D27D3EE4472D0C962A31B9B88618A6BC319334E175A5209FAA899
'use strict';
import template from './customerMasterPartNumber.html-modified.js';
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
