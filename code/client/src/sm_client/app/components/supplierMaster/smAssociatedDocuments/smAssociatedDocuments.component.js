'use strict';
import template from './smAssociatedDocuments.html-modified.js';
import controller from './smAssociatedDocuments.controller';

let smAssociatedDocumentsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default smAssociatedDocumentsComponent;
