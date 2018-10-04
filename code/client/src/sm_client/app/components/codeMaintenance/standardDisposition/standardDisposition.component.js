// LINT_TAG 22137A493DDF175C8243E74B1832049A6A8FF3C33610D4D08F4726CE5B65FDB3
'use strict';
import template from './standardDisposition.html!text';
import controller from './standardDisposition.controller';

let standardDispositionComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default standardDispositionComponent;