// LINT_TAG 6FF49ADFF0B7D272FB19C7E28E816280503F25A7E0B7ED112A8FCE95CA68F7A8
'use strict';
import template from './findingCodeQuery.html-modified.js';
import controller from './findingCodeQuery.controller';

let findingCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default findingCodeQueryComponent;
