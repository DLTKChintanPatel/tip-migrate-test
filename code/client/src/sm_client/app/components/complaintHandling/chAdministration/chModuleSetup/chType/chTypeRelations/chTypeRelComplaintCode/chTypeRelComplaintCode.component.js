// LINT_TAG BD02C23BB12AD83FC7422E66E159B3F3208DA85BCECD99168D6DCFFCD16B8608
'use strict';
import template from './chTypeRelComplaintCode.html-modified.js';
import controller from './chTypeRelComplaintCode.controller';

let chTypeRelComplaintCodeComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chTypeRelComplaintCodeComponent;