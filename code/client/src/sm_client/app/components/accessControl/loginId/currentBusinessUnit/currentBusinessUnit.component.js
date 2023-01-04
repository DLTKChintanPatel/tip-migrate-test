// LINT_TAG D41BE021691B07C722BF67B0AC6C046AE29DF99B262F040BCC056594252E0B93
'use strict';
import template from './currentBusinessUnit.html-modified.js';
import controller from './currentBusinessUnit.controller';

let currentBusinessUnitComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default currentBusinessUnitComponent;
