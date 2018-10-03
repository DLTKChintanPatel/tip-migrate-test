// LINT_TAG 5BD5851B2F27347B8F776E35CB9531EAC53BC831ACAFAFD8203A18255E33F6B1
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