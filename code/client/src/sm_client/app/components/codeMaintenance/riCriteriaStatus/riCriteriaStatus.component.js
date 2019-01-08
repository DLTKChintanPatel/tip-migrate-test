// LINT_TAG 1B6370A36FA11300D3EDEBC00FFD42060712322587194E284B815719B6A27224
'use strict';
import template from './riCriteriaStatus.html!text';
import controller from './riCriteriaStatusState.controller';

let riCriteriaStatusComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riCriteriaStatusComponent;