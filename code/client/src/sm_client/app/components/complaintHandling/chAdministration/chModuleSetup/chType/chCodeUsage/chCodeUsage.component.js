// LINT_TAG 71F61FB924576EA9FC6B761BF76637C2DFA5D34318B5757C234D2AAC47D8A43A
'use strict';
import template from './chCodeUsage.html-modified.js';
import controller from './chCodeUsage.controller';

let chCodeUsageComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chCodeUsageComponent;