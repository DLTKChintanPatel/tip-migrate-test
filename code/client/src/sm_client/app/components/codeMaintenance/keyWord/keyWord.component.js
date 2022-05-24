// LINT_TAG E891280E59E49D42B819DCB3425DFE2F4706482CDACA11F76624781068973BA3
'use strict';
import template from './keyword.html-modified.js';
import controller from './keywordState.controller';

let keywordComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default keywordComponent;