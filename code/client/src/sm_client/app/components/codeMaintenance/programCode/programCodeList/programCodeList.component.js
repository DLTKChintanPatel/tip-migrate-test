// LINT_TAG 2B3C8112EF04F2119CDE0227B828554ABDD7438A9CAA5F68F410B4081EB8D2AB
'use strict';
import template from './programCodeList.html!text';
import controller from './programCodeList.controller';

let programCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default programCodeListComponent;
