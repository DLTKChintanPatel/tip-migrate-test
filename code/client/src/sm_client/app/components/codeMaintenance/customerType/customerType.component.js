// LINT_TAG F877BC1D631732CD3CFF2FD693455B7CB2196CD8968D19D91227B1FBD81016D4
'use strict';
import template from './customerType.html-modified.js';
import controller from './customerTypeState.controller';

let customerTypeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default customerTypeComponent;