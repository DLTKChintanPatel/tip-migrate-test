// LINT_TAG 3B3B7034A5B5E4F46904C290043D09A37DF255997CF593886D9AD294C4A2815D
'use strict';
import template from './sampleMethodFormView.html!text';
import controller from './sampleMethodFormView.controller';

let sampleMethodFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sampleMethodFormViewComponent;
