'use strict';
import template from './dmReleasedDocument.html!text';
import controller from './dmReleasedDocument.controller';

let dmReleasedDocumentComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dmReleasedDocumentComponent;
