// LINT_TAG 6DD3C51B1449991CD7E65CF04256F92BBB911F101B8A5A7C18E3361AAC29BB46
'use strict';
import template from './traceableResult.html-modified.js';
import controller from './traceableResult.controller';

let traceableResultComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default traceableResultComponent;
