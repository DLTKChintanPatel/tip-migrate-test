// LINT_TAG 29B6473110BC601626C969253D983264C488FB2B90FFC4DC4C0B424DE055CAED
'use strict';
import template from './amPartGroupToCommonCrit.html!text';
import controller from './amPartGroupToCommonCrit.controller';

let amPartGroupToCommonCritComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amPartGroupToCommonCritComponent;