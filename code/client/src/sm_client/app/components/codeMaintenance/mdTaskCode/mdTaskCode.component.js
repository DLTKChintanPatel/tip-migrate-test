// LINT_TAG 544EE17A5208565E50917818A673DF46713D4C1DEC0E2DAAC08F1A424D6F8BB1
'use strict';
import template from './mdTaskCode.html-modified.js';
import controller from './mdTaskCodeState.controller';

let mdTaskCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default mdTaskCodeComponent;