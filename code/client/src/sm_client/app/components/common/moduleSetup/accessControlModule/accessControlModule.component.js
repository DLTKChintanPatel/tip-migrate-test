// LINT_TAG E78048484B2DA6EEE2919F3476BCB8F25483EB6498DFE7225F1CF820046EDF55
'use strict';
import template from './accessControlModule.html!text';
import controller from './accessControlModule.controller';

let accessControlModuleComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
            lang: '=',
            fieldname: '=',
			pagescope: '='
		},
		bindToController: true
	};
};

export default accessControlModuleComponent;
