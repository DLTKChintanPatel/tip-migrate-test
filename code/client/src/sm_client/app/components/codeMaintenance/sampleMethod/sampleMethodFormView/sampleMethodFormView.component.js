// LINT_TAG 3AEA8110673854605225B6FCAD88C9139829B4F88D473DF9028E6551F5F0DC0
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
