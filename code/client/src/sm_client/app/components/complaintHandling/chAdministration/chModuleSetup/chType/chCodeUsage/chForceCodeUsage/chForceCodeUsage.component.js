// LINT_TAG 2F15A873B16C54CEA367677788D9ABBFFAC9898D4DDDD35B8EA50A838179B44E
'use strict';
import template from './chForceCodeUsage.html-modified.js';
import controller from './chForceCodeUsage.controller';

let chForceCodeUsageComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chForceCodeUsageComponent;