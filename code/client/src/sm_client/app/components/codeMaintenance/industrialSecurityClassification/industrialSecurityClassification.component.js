// LINT_TAG 589378CDDB2A0476C0588EABE63CEE229A9BC6556450B4329394296CF18515A
'use strict';
import template from './industrialSecurityClassification.html-modified.js';
import controller from './industrialSecurityClassification.controller';

let industrialSecurityClassificationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default industrialSecurityClassificationComponent;
