// LINT_TAG 5F579A01B74AC0EC25C84B01DEF0BF3FA5CF90953998E566A719CF6EB002F501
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
