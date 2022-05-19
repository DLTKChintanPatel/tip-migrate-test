// LINT_TAG FBBC53F0A8D418D8DD57FADB2A81394459C79698FC2D9272B8F46CDFB097DF92
'use strict';
import template from './chTypeRelSourceCode.html-modified.js';
import controller from './chTypeRelSourceCode.controller';

let chTypeRelSourceCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chTypeRelSourceCodeComponent;