// LINT_TAG EE1EC9DFE15D1114818D0FF15802B4375C4E352A7F8EEB70126DA4E2C2F3A95B
'use strict';
import template from './sampleMethodFormView.html-modified.js';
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
