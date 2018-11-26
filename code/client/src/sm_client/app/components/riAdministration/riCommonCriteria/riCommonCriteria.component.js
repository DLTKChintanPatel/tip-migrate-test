// LINT_TAG 6DB9448DB29618BB24370489E7EC1B37180E73892B4E8B40EB1231ADACA1C03F
'use strict';
import template from './riCommonCriteria.html!text';
import controller from './riCommonCriteriaState.controller';

let riCommonCriteriaComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riCommonCriteriaComponent;