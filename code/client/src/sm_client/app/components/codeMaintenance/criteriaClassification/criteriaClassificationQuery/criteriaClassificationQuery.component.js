// LINT_TAG 1ADD2F9DD889D02020A5300D2EAD3658D04C40B27C8159D50E263B08FF66D9F8
'use strict';
import template from './criteriaClassificationQuery.html!text';
import controller from './criteriaClassificationQuery.controller';

let criteriaClassificationQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default criteriaClassificationQueryComponent;
