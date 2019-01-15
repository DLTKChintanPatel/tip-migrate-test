// LINT_TAG 5234F79E173A04D77E2601D6EE837F87E404AE73DF3B23F5776845BA48FBF3F
'use strict';
import template from './costWorkType.html!text';
import controller from './costWorkTypeState.controller';

let costWorkTypeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default costWorkTypeComponent;