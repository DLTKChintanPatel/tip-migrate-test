// LINT_TAG E81E8153D78E8175C05B67EB2CF1794BD9CDC66A164704C0834EA972CA58CF2B
'use strict';
import template from './environment.html!text';
import controller from './environmentState.controller';

let environmentComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default environmentComponent;