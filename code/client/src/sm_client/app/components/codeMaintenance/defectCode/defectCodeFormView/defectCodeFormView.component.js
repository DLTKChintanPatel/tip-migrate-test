// LINT_TAG 662813327598B60C00D92518E1C534A196F7110B7354CFCF268C3BCC8DD27EC8
'use strict';
import template from './defectCodeFormView.html-modified.js';
import controller from './defectCodeFormView.controller';

let defectCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default defectCodeFormViewComponent;
