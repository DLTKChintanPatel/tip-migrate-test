// LINT_TAG 3DC4C377BDA5A50CA417716C3E915279B2EE757D81F37C961A9EE5894C1122BA
'use strict';
import template from './traceableBOMLowerRel.html!text';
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
