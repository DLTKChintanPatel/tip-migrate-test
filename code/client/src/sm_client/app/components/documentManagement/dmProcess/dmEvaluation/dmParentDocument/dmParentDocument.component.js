'use strict';
import template from './dmParentDocument.html-modified.js';
import controller from './dmParentDocument.controller';

let dmParentDocumentComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dmParentDocumentComponent;
