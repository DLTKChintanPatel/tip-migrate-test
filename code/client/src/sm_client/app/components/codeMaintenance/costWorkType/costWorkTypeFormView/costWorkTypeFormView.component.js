// LINT_TAG EBB207B2B929E98D8463CB026B80E59AE7A8070B1F4A2BA81F80B7176F73B467
'use strict';
import template from './costWorkTypeFormView.html!text';
import controller from './costWorkTypeFormView.controller';

let costWorkTypeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default costWorkTypeFormViewComponent;
