// LINT_TAG A10CB1AAA15FD0B08CDD37A13575311B551F2EE8D5987219556DF712FBD5948C
'use strict';
import template from './federalSupplyCode.html-modified.js';
import controller from './federalSupplyCode.controller';

let federalSupplyCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default federalSupplyCodeComponent;
