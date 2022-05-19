// LINT_TAG F42D53B67B37B0D7EC64334357F3502F3BE751B13C6C543C82E6E8EF7C5649F0
'use strict';
import template from './traceableBOMLowerRel.html-modified.js';
import controller from './traceableBOMLowerRel.controller';

let traceableBOMLowerRelComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default traceableBOMLowerRelComponent;
