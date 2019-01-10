// LINT_TAG 1F6F3B444483524DED75345F9B4ACA674AF09DEC95D302CDDBD86F8D345C9BDC
'use strict';
import template from './sampleMethodList.html!text';
import controller from './sampleMethodList.controller';

let sampleMethodListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sampleMethodListComponent;
