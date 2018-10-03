// LINT_TAG 6923A7249DA4A1005246C77835A67CAA0A71DB192AD355CF909F0A8C75660F12
'use strict';
import template from './standardClosureList.html!text';
import controller from './standardClosureList.controller';

let standardClosureListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default standardClosureListComponent;
