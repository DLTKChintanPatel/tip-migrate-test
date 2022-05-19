// LINT_TAG AE678C245E4F410C99F1150C5A6E36BD022F6077A801B82AD1CFF9D359104E55
'use strict';
import template from './environment.html-modified.js';
import controller from './environmentState.controller';

let environmentComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default environmentComponent;